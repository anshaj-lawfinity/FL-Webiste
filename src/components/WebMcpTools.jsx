"use client";
import { useEffect } from "react";

// Registers WebMCP tools (navigator.modelContext) for in-browser AI agents.
// No-op in browsers without WebMCP support.
export default function WebMcpTools() {
  useEffect(() => {
    const mc = typeof navigator !== "undefined" ? navigator.modelContext : null;
    if (!mc?.registerTool) return;

    const callMcp = async (name, args) => {
      const res = await fetch("/api/mcp", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ jsonrpc: "2.0", id: Date.now(), method: "tools/call", params: { name, arguments: args || {} } }),
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error.message);
      return data.result;
    };

    const registrations = [];
    fetch("/api/mcp", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/list" }),
    })
      .then((r) => r.json())
      .then(({ result }) => {
        for (const t of result?.tools || []) {
          try {
            const reg = mc.registerTool({
              name: t.name,
              description: t.description,
              inputSchema: t.inputSchema,
              annotations: t.annotations,
              execute: (args) => callMcp(t.name, args),
            });
            registrations.push(reg);
          } catch {}
        }
      })
      .catch(() => {});

    return () => {
      for (const r of registrations) r?.unregister?.();
    };
  }, []);

  return null;
}
