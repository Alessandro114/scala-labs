# Works from the folder, silent from npx

Our server started with `node dist/index.js` and did nothing when launched with `npx`. No error, no output.

The cause was the usual "am I the entry point?" guard:

```js
// broken: npm starts the bin through a symlink, so the two paths differ
import.meta.url === pathToFileURL(process.argv[1]).href
```

The fix is to compare the real path:

```js
import { realpathSync } from "node:fs";
import.meta.url === pathToFileURL(realpathSync(process.argv[1])).href
```

**Check:** `npm pack`, `npm install` the tarball in an empty folder, and start the server there with `npx <bin-name>`, not with `node`.
