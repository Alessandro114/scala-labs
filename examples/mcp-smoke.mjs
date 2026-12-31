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

const argv = process.argv.slice(2);
const callAll = argv[0] === "--call-all";
if (callAll) argv.shift();
const [target, ...args] = argv;
if (!target) {
  console.error("usage: mcp-smoke.mjs [--call-all] <url> | <command> [args...]");
  process.exit(2);
}
// stdio servers inherit your environment, so API keys such as SCORE_API_KEY reach them.
// npm_config_package is dropped: left in place, it breaks a server started with `npx`.
const env = Object.fromEntries(Object.entries(process.env).filter(([k]) => !/^npm_config_(package|call)$/i.test(k)));
const transport = /^https?:\/\//.test(target)
  ? new StreamableHTTPClientTransport(new URL(target))
  : new StdioClientTransport({ command: target, args, env });
const client = new Client({ name: "mcp-smoke", version: "0.1.0" });
try {
  await client.connect(transport);
  const { tools } = await client.listTools();
  console.log(`OK ${client.getServerVersion()?.name}: ${tools.length} tools`);
  let problems = 0;
  let skipped = 0;
  for (const t of tools) {
    const notes = [];
    if (!t.description) notes.push("no description: the model cannot choose it well");
    // Tools with required arguments are called with none: a server must reject that.
    // Only read-only tools by default, so a weakly validated server cannot act on your account.
    if (t.inputSchema.required?.length && !callAll && !t.annotations?.readOnlyHint) {
      skipped++;
    } else if (t.inputSchema.required?.length) {
      const r = await client.callTool({ name: t.name, arguments: {} }).catch((e) => ({ isError: true, content: [{ type: "text", text: e.message }] }));
      const text = r.content?.[0]?.text ?? "";
      if (!r.isError) notes.push("accepted a call with missing arguments");
      else if (text.length < 15) notes.push(`unhelpful error: "${text}"`);
    }
    problems += notes.length;
    console.log(` - ${t.name}${notes.length ? `  (${notes.join("; ")})` : ""}`);
  }
  if (skipped) console.log(`${skipped} ${skipped === 1 ? "tool" : "tools"} not called: no readOnlyHint. Add --call-all to call them too (use a test account).`);
  if (problems) process.exitCode = 1;
  await client.close();
} catch (err) {
  console.error(`FAIL ${err.message}`);
  process.exit(1);
}
