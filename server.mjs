#!/usr/bin/env node
// SCALA Labs as an MCP server: your assistant can list and read the lessons.
import { readFileSync, readdirSync } from "node:fs";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const docs = new Map();
for (const dir of ["lessons", "playbook"]) {
  const base = new URL(`./${dir}/`, import.meta.url);
  for (const file of readdirSync(base).filter((f) => f.endsWith(".md")).sort()) {
    const text = readFileSync(new URL(file, base), "utf8");
    docs.set(file.slice(0, -3), { title: text.split("\n")[0].replace(/^#\s*/, ""), text });
  }
}

const server = new McpServer({ name: "scala-labs", version: "0.1.0" });

server.tool("list_lessons", "List the SCALA Labs lessons and playbooks (id and title).", {}, { readOnlyHint: true }, async () => ({
  content: [{ type: "text", text: [...docs].map(([id, d]) => `${id}: ${d.title}`).join("\n") }],
}));

server.tool("read_lesson", "Read one lesson or playbook as Markdown.", { id: z.string().describe("An id from list_lessons") }, { readOnlyHint: true }, async ({ id }) => {
  const doc = docs.get(id);
  return doc
    ? { content: [{ type: "text", text: doc.text }] }
    : { isError: true, content: [{ type: "text", text: `Unknown id "${id}". Valid ids: ${[...docs.keys()].join(", ")}` }] };
});

await server.connect(new StdioServerTransport());
