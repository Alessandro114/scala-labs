# Installing scala-labs (for AI agents)

Requires Node 20+. No API key, no account, no configuration.

Add this to the MCP settings file (in Cline: `cline_mcp_settings.json`):

```json
{ "mcpServers": { "scala-labs": { "command": "npx", "args": ["-y", "scala-labs"] } } }
```

Verify: the server exposes two read-only tools, `list_lessons` and `read_lesson`. Call `list_lessons`, then `read_lesson` with one of the returned ids.
