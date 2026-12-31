import assert from "node:assert/strict";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";

const client = new Client({ name: "test", version: "0.0.0" });
await client.connect(new StdioClientTransport({ command: process.execPath, args: ["server.mjs"] }));
const { tools } = await client.listTools();
assert.deepEqual(tools.map((t) => t.name).sort(), ["list_lessons", "read_lesson"]);
const list = (await client.callTool({ name: "list_lessons", arguments: {} })).content[0].text.split("\n");
assert.ok(list.length >= 6);
for (const line of list) {
  const r = await client.callTool({ name: "read_lesson", arguments: { id: line.split(":")[0] } });
  assert.ok(!r.isError && r.content[0].text.startsWith("# "), line);
}
const bad = await client.callTool({ name: "read_lesson", arguments: { id: "nope" } });
assert.ok(bad.isError && bad.content[0].text.includes("Valid ids"));
await client.close();
console.log(`ok: ${list.length} documents readable`);
