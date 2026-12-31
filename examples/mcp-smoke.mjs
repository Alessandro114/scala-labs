#!/usr/bin/env node
// Test an MCP server the way a client does: initialize, then tools/list.
// From the repo root, after `npm install`:
//   node examples/mcp-smoke.mjs https://mcp.get-scala.com/public/mcp
//   node examples/mcp-smoke.mjs node server.mjs
// Exits 1 if a tool has no description or rejects bad input without saying why.
// Speaks the 2025-11-25 handshake (SDK 1.x); see lessons/01.
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/sdk/client/streamableHttp.js";

const [target, ...args] = process.argv.slice(2);
if (!target) {
  console.error("usage: mcp-smoke.mjs <url> | <command> [args...]");
  process.exit(2);
}
// stdio servers inherit your environment, so API keys such as SCORE_API_KEY reach them.
const transport = /^https?:\/\//.test(target)
  ? new StreamableHTTPClientTransport(new URL(target))
  : new StdioClientTransport({ command: target, args, env: { ...process.env } });
const client = new Client({ name: "mcp-smoke", version: "0.1.0" });
try {
  await client.connect(transport);
  const { tools } = await client.listTools();
  console.log(`OK ${client.getServerVersion()?.name}: ${tools.length} tools`);
  let problems = 0;
  for (const t of tools) {
    const notes = [];
    if (!t.description) notes.push("no description: the model cannot choose it well");
    // Only tools with required arguments are called, with none: a server must reject that.
    if (t.inputSchema.required?.length) {
      const r = await client.callTool({ name: t.name, arguments: {} }).catch((e) => ({ isError: true, content: [{ type: "text", text: e.message }] }));
      const text = r.content?.[0]?.text ?? "";
      if (!r.isError) notes.push("accepted a call with missing arguments");
      else if (text.length < 15) notes.push(`unhelpful error: "${text}"`);
    }
    problems += notes.length;
    console.log(` - ${t.name}${notes.length ? `  (${notes.join("; ")})` : ""}`);
  }
  if (problems) process.exitCode = 1;
  await client.close();
} catch (err) {
  console.error(`FAIL ${err.message}`);
  process.exit(1);
}
