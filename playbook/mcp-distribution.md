# Where people can find your MCP server

A server nobody can find is not used. Do these in order; each step makes the next one easier.

1. **README**: one command to install, visible without scrolling. Then three example questions a user can ask.
2. **One entry without sign-in**, so anyone can try in a minute.
3. **npm** (or your package registry), with `mcp` and `model-context-protocol` in the keywords.
4. **Official MCP Registry** (registry.modelcontextprotocol.io). For an npm package, add `"mcpName"` to `package.json`, equal to `name` in `server.json`, publish to npm, then run `mcp-publisher init`, `mcp-publisher login github`, `mcp-publisher publish`.
5. **GitHub topics**: `mcp`, `mcp-server`, plus your domain.
6. **Catalogues**: Glama, mcp.so, mcpservers.org, awesome-mcp-servers, and the marketplaces of the clients your users have. Read each one's rules first.
7. **A page on your site** called "Connect in 1 minute", with a block per client.
8. **Releases with notes**, often and small: each one is a reason to talk about it.
9. **One useful write-up per real problem you solved**, linking to the repo.

Do not buy or trade stars, and do not automate comments: it breaks platform rules and tells you nothing about real use.

**Measure:** npm downloads per week, repo views and referrers (GitHub Insights, Traffic), and calls to your tools.
