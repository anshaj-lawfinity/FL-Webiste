import { SITE_NAME, SITE_SUMMARY, SITE_URL } from "@/lib/agentSite";
import { MCP_TOOLS, MCP_SERVER_INFO, MCP_PROTOCOL_VERSION } from "@/lib/mcpServer";

export const dynamic = "force-static";

// MCP Server Card (SEP-1649).
export function GET() {
  const card = {
    $schema: "https://static.modelcontextprotocol.io/schemas/mcp-server-card/v1.json",
    version: "1.0",
    protocolVersion: MCP_PROTOCOL_VERSION,
    serverInfo: { ...MCP_SERVER_INFO, title: SITE_NAME },
    name: MCP_SERVER_INFO.name,
    title: SITE_NAME,
    description: SITE_SUMMARY,
    websiteUrl: SITE_URL,
    endpoint: `${SITE_URL}/api/mcp`,
    transport: { type: "streamable-http", endpoint: `${SITE_URL}/api/mcp` },
    remotes: [{ type: "streamable-http", url: `${SITE_URL}/api/mcp` }],
    capabilities: { tools: { listChanged: false } },
    authentication: { required: false },
    tools: MCP_TOOLS.map(({ name, title, description }) => ({ name, title, description })),
  };
  return Response.json(card, {
    headers: { "Cache-Control": "public, max-age=3600", "Access-Control-Allow-Origin": "*" },
  });
}
