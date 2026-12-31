# Test your server the way a client does

Unit tests can pass while no client can use your server. The test that counts goes through the protocol: connect, agree on a protocol version, list the tools.

```bash
git clone https://github.com/Alessandro114/scala-labs && cd scala-labs && npm install
node examples/mcp-smoke.mjs node server.mjs                        # this repo's own server
node examples/mcp-smoke.mjs https://mcp.get-scala.com/public/mcp
```

`mcp-smoke.mjs` takes a command (stdio) or a URL (Streamable HTTP) and prints the tools a client would see. If a server needs a key, set it in your environment first (bash: `SCORE_API_KEY=your-key node examples/mcp-smoke.mjs npx -y score-mcp-quickstart`; PowerShell: `$env:SCORE_API_KEY="your-key"; node examples/mcp-smoke.mjs npx -y score-mcp-quickstart`).

The script also calls tools that have required arguments without any: each must be refused with a message that says what is wrong. It exits 1 otherwise, so you can run it in CI. By default it calls only tools marked `readOnlyHint`; `--call-all` calls the others too, so use a test account.

**Protocol note:** the script uses SDK 1.x and the `initialize` handshake of the 2025-11-25 spec. The [2026-07-28 spec](https://modelcontextprotocol.io/specification/2026-07-28/changelog) removes that handshake in favour of stateless requests and `server/discover`. A server that only speaks the new revision will fail this script.

Run it against the **published** package, not your working folder: that is what your users run. Then call each tool once with real arguments, and once with wrong ones.

**Also check:** start it without any key. Does it explain what is missing, or does it just close the connection?

**Check:** does every tool have a description? The model picks tools from names and descriptions, not from your README.
