import { handleRpc, MCP_SERVER_INFO } from "@/lib/mcpServer";

export const dynamic = "force-dynamic";

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Accept, Mcp-Session-Id, Mcp-Protocol-Version",
};

export function OPTIONS() {
  return new Response(null, { status: 204, headers: CORS });
}

// Stateless server: no SSE stream for server-initiated messages.
export function GET() {
  return Response.json({ ...MCP_SERVER_INFO, transport: "streamable-http", usage: "POST JSON-RPC 2.0 messages to this URL" }, { status: 405, headers: { ...CORS, Allow: "POST, OPTIONS" } });
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } }, { status: 400, headers: CORS });
  }
  const origin = request.nextUrl.origin;
  if (Array.isArray(body)) {
    const out = (await Promise.all(body.map((m) => handleRpc(m, origin)))).filter(Boolean);
    return out.length ? Response.json(out, { headers: CORS }) : new Response(null, { status: 202, headers: CORS });
  }
  const out = await handleRpc(body, origin);
  return out ? Response.json(out, { headers: CORS }) : new Response(null, { status: 202, headers: CORS });
}
