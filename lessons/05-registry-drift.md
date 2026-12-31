# Your registry entry goes stale

Publishing to npm does not update the official MCP Registry. We found our own entry still on 1.1.0 while npm was on 1.2.0, and at the time of writing the commands below may still show it.

Compare the two:

```bash
npm view scala-mcp-server version
curl -s "https://registry.modelcontextprotocol.io/v0.1/servers/io.github.Alessandro114%2Fscala-ai-os/versions/latest" \
  | node -pe "JSON.parse(require('fs').readFileSync(0)).server.version"
```

Fix it by publishing the registry entry as part of the release, not as a separate chore: bump `server.json`, then `mcp-publisher publish`.

**Check:** add the version comparison to your release checklist, or to CI.
