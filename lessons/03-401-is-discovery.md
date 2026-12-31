# A 401 can be the right answer

A remote MCP server that needs sign-in should refuse an anonymous request, and say where to sign in:

```
HTTP/2 401
www-authenticate: Bearer resource_metadata="https://example.com/.well-known/oauth-protected-resource"
```

The client reads that document, finds the authorization server, and opens the sign-in page. Without the header, clients fall back to the well-known URI (`/.well-known/oauth-protected-resource`, with and without your endpoint path). Serve at least one of the two; the header is the most direct.

Try it on ours:

```bash
curl -si -X POST https://mcp.get-scala.com/mcp -H "content-type: application/json" -d "{}" | grep -i www-authenticate
curl -s https://mcp.get-scala.com/.well-known/oauth-protected-resource
```

**Check:** also offer something that works without sign-in (public docs, prices, a demo tool). People try before they register.
