// Minimal stateless MCP server (Streamable HTTP, JSON responses).
import { CONTACT, SERVICE_PAGES, SITE_URL, SITE_SUMMARY } from "@/lib/agentSite";
import { POST as calculateFee } from "@/app/api/calculate-fee/route";

export const MCP_PROTOCOL_VERSION = "2025-06-18";
export const MCP_SERVER_INFO = { name: "in.factorylicence/mcp", version: "1.0.0" };

export const MCP_TOOLS = [
  {
    name: "list_services",
    title: "List services",
    description: "List the licensing and compliance services FactoryLicence.in offers, with page URLs and contact details.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
    annotations: { readOnlyHint: true },
  },
  {
    name: "estimate_pollution_consent_fee",
    title: "Estimate pollution consent fee",
    description: "Estimate the government fee for a pollution control consent (CTE or CTO) in Delhi, Haryana or Uttar Pradesh. This is an estimate, not an official quote.",
    inputSchema: {
      type: "object",
      properties: {
        state: { type: "string", enum: ["Delhi", "Haryana", "Uttar_Pradesh"] },
        type: { type: "string", enum: ["CTE", "CTO"], description: "CTE = Consent to Establish, CTO = Consent to Operate" },
        category: { type: "string", enum: ["Red", "Orange", "Green"], description: "Industry pollution category. Delhi supports Green and Orange only." },
        investment: { type: "number", description: "Capital investment in lakh INR" },
        years: { type: "integer", minimum: 1, description: "Consent validity in years (CTO only)" },
      },
      required: ["state", "type", "category", "investment"],
      additionalProperties: false,
    },
    annotations: { readOnlyHint: true },
  },
  {
    name: "submit_enquiry",
    title: "Send an enquiry",
    description: "Send a callback request to the FactoryLicence.in team. Only use with the user's explicit consent to share their name, phone and email.",
    inputSchema: {
      type: "object",
      properties: {
        name: { type: "string" },
        phone: { type: "string" },
        email: { type: "string", format: "email" },
        state: { type: "string" },
        service: { type: "string" },
        description: { type: "string" },
      },
      required: ["name", "phone", "email"],
      additionalProperties: false,
    },
    annotations: { readOnlyHint: false, destructiveHint: false },
  },
];

const text = (t, isError = false) => ({ content: [{ type: "text", text: t }], isError });

export async function callTool(name, args = {}, origin = SITE_URL) {
  if (name === "list_services") {
    return text(JSON.stringify({ summary: SITE_SUMMARY, contact: CONTACT, services: SERVICE_PAGES.map((s) => ({ ...s, url: `${SITE_URL}${s.path}` })) }, null, 2));
  }
  if (name === "estimate_pollution_consent_fee") {
    const { state, ...form } = args;
    const res = await calculateFee(new Request("http://local/api/calculate-fee", { method: "POST", body: JSON.stringify({ state, form }) }));
    const data = await res.json();
    if (!res.ok || data.fee == null || Number.isNaN(data.fee)) return text(`Could not estimate the fee: ${data.message || "unsupported input"}`, true);
    return text(JSON.stringify({ currency: "INR", ...data, note: "Estimate only; official fees are set by the state pollution control board." }));
  }
  if (name === "submit_enquiry") {
    if (!args.name || !args.phone || !args.email) return text("name, phone and email are required", true);
    const body = new URLSearchParams({
      name: args.name, phone: args.phone, email: args.email, state: args.state || "",
      description: args.description || "", serviceName: args.service || "",
      pageSource: `${SITE_URL}/api/mcp`, source: "mcp-agent", timestamp: new Date().toISOString(),
    });
    const res = await fetch(new URL("/api/submit-contact", origin), { method: "POST", body, headers: { "Content-Type": "application/x-www-form-urlencoded" } });
    return res.ok ? text("Enquiry sent. The team will call back during business hours.") : text("The enquiry could not be sent.", true);
  }
  throw Object.assign(new Error(`Unknown tool: ${name}`), { code: -32602 });
}

export async function handleRpc(msg, origin) {
  const { id, method, params } = msg || {};
  const ok = (result) => ({ jsonrpc: "2.0", id, result });
  const err = (code, message) => ({ jsonrpc: "2.0", id: id ?? null, error: { code, message } });
  if (!msg || msg.jsonrpc !== "2.0" || typeof method !== "string") return err(-32600, "Invalid Request");
  if (id === undefined) return null; // notification
  switch (method) {
    case "initialize":
      return ok({ protocolVersion: MCP_PROTOCOL_VERSION, capabilities: { tools: { listChanged: false } }, serverInfo: MCP_SERVER_INFO, instructions: SITE_SUMMARY });
    case "ping":
      return ok({});
    case "tools/list":
      return ok({ tools: MCP_TOOLS });
    case "tools/call":
      try {
        return ok(await callTool(params?.name, params?.arguments, origin));
      } catch (e) {
        return err(e.code || -32603, e.message);
      }
    default:
      return err(-32601, `Method not found: ${method}`);
  }
}
