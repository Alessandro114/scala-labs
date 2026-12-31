# Write errors the model can recover from

The reader of your error message is a model that will try again. Tell it what would work.

```
Bad:  Not found
Good: Unknown product. Valid ids: oktavus, scala-ai-os, score, academy
```

With the second one the assistant has what it needs to fix its own call.

Return tool failures as results with `isError: true`, so the model sees the text:

```js
return { isError: true, content: [{ type: "text", text: `Unknown id "${id}". Valid ids: ${ids.join(", ")}` }] };
```

**Check:** call every tool with a wrong argument. Could you fix the call using only the reply?
