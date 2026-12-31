# SCALA Labs

[![ci](https://github.com/Alessandro114/scala-labs/actions/workflows/ci.yml/badge.svg)](https://github.com/Alessandro114/scala-labs/actions/workflows/ci.yml)

Short, tested lessons on building MCP servers and getting them used. Each one comes from a problem we hit on our own servers, fits on one screen, and ends with something you can run.

## Let your assistant read them

```bash
claude mcp add scala-labs -- npx -y github:Alessandro114/scala-labs
```

Then ask, for example:

- *"Use scala-labs: what should I check before publishing my MCP server?"*
- *"Use scala-labs: why does my server do nothing when started with npx?"*
- *"Use scala-labs: should my remote server answer 401?"*

Other clients:

```json
{ "mcpServers": { "scala-labs": { "command": "npx", "args": ["-y", "github:Alessandro114/scala-labs"] } } }
```

No account, no key. The server only reads the Markdown files in this repo.

## Smoke-test your own server

```bash
npx -y -p github:Alessandro114/scala-labs mcp-smoke https://mcp.get-scala.com/public/mcp
```

```
OK scala-gateway-public: 5 tools
 - list_products
 - get_product
 ...
```

Pass a URL, or the command that starts your server. It lists what a client sees, checks descriptions and error replies, and exits 1 on problems. It calls only tools marked `readOnlyHint` (with no arguments); `--call-all` calls the rest too, so use a test account.

## Lessons

| # | Lesson |
|---|---|
| 1 | [Test your server the way a client does](lessons/01-test-like-a-client.md) |
| 2 | [Works from the folder, silent from npx](lessons/02-npx-symlink.md) |
| 3 | [A 401 can be the right answer](lessons/03-401-is-discovery.md) |
| 4 | [Write errors the model can recover from](lessons/04-errors-that-teach.md) |
| 5 | [Your registry entry goes stale](lessons/05-registry-drift.md) |

Playbook: [Where people can find your MCP server](playbook/mcp-distribution.md)

Watch the repo for new lessons, or get measured cases on running a company with AI by email: [The Automated Company](https://get-scala.com/en/newsletter?utm_source=github&utm_medium=readme&utm_campaign=labs) (free).

## Contributing

A lesson is welcome if you hit the problem yourself, can show the fix, and it fits on one screen. Open a pull request.

SCALA Labs is part of [S.C.A.L.A.](https://get-scala.com/en/ecosystem). MIT licence.
