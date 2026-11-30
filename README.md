# archscript-diagram

Architecture diagrams from code. Write [ArchScript](https://archscript.dev), get an
interactive diagram: automatic layout, zoom, pan and an info card on hover.
Free for personal and commercial use. Runs entirely in the browser; nothing is sent to a server.

[Documentation](https://archscript.dev/library/) · [Language](https://archscript.dev/docs/) · [Wiki.js](https://archscript.dev/wikijs/) · [GitHub](https://github.com/schlummer13/archscript-diagram)

It draws and checks the syntax. Architecture rules, reviews and visual editing are
part of the [ArchScript apps](https://archscript.dev).

## Install

```bash
npm install archscript-diagram
```

Or from a CDN, without a build step:

```html
<div id="diagram"></div>
<script src="https://cdn.jsdelivr.net/npm/archscript-diagram@1/dist/archscript.js"></script>
<script>
  ArchScript.createDiagram("#diagram", { code: "project Shop\nelement service \"Orders\" as orders" });
</script>
```

```js
import { createDiagram } from "https://cdn.jsdelivr.net/npm/archscript-diagram@1/dist/index.js";
```

The script also turns every `<pre><code class="language-archscript">` block on the page
into a diagram. The global `ArchScript` has `createDiagram`, `renderSvg`, `check` and `scan`.

## JavaScript

```js
import { createDiagram } from "archscript-diagram";

const diagram = createDiagram("#diagram", {
  code: `
    project Shop
    element service "Orders" as orders { tech "Rust" }
    element database "Orders DB" as db
    relation orders -> db : stores
  `,
  colors: true,
});

diagram.update({ theme: "dark" });
diagram.fit();
const svg = await diagram.toSvg();
diagram.destroy();
```

## Frameworks

React:

```jsx
import { ArchScriptDiagram } from "archscript-diagram/react";

<ArchScriptDiagram code={code} colors height="auto" onSelect={(element) => console.log(element.name)} />
```

Vue:

```vue
<script setup>
import { ArchScriptDiagram } from "archscript-diagram/vue";
</script>

<template>
  <ArchScriptDiagram :code="code" :colors="true" height="auto" @select="onSelect" />
</template>
```

Svelte:

```svelte
<script>
  import { archscript } from "archscript-diagram/svelte";
</script>

<div use:archscript={{ code, colors: true }}></div>
```

Angular, Astro, plain HTML and everything else: the web component.

```html
<script type="module">import "archscript-diagram/define";</script>

<archscript-diagram colors height="auto">
  project Shop
  element service "Orders" as orders
  element database "Orders DB" as db
  relation orders -> db : stores
</archscript-diagram>
```

HTML minifiers and JSX may change whitespace: put the source in a `<pre>` inside the element
or use the `code` property.

Attributes: `code`, `theme`, `colors` (`true` or JSON), `dark-colors`, `height`,
`direction`, `detail`, `flow`, `title-text`, `toolbar`, `show-code`, `hover`, `border`, `lazy`, `lang`.
Properties: `code`, `options`. Events: `archscript-select`, `archscript-render`, `archscript-error`.
Importing is safe on a server (Next.js, Nuxt); drawing happens in the browser.

## Options

| Option | Values | Default |
| --- | --- | --- |
| `code` | ArchScript source | |
| `theme` | `auto`, `light`, `dark`, `blueprint-light`, `blueprint-dark` | `auto` |
| `isDark` | function replacing the `auto` detection | |
| `colors` | `true` (by category) or your own colors | off |
| `darkColors` | like `colors`, used in dark mode | `colors` |
| `height` | pixels, CSS length, `"auto"` | 440 |
| `direction` | `down`, `right` | `down` |
| `detail` | `compact`, `normal`, `full` | `normal` |
| `flow` | name of a `flow` to highlight | |
| `title` | heading in the diagram | |
| `fontFamily` | CSS font family | system font |
| `toolbar`, `hover`, `border` | booleans | `true` |
| `showCode` | button that shows the source | `false` |
| `lazy` | load only when near the viewport | `true` for the web component |
| `lang` | `en`, `de` | page language |
| `onSelect`, `onRender`, `onError` | callbacks | |

### Your own colors

```js
createDiagram("#diagram", {
  code,
  colors: {
    background: "transparent",
    nodeFill: "var(--surface)",
    nodeStroke: "#334155",
    text: "#0f172a",
    muted: "#64748b",
    edge: "#475569",
    accent: "#2563eb",
    containerFill: "#f8fafc",
    containerStroke: "#cbd5e1",
    kinds: { service: "#2563eb", database: "#7c3aed" },
    categories: { messaging: "orange" },
  },
});
```

Values are any CSS color or a custom property (`var(--name)`); invalid ones are ignored.
Categories: `actor`, `client`, `component`, `datastore`, `messaging`, `storage`,
`network`, `external`, `security`, `observability`. A `color "#…"` in the code wins.

The diagram lives in a shadow root, so page styles do not leak in.

## Other functions

- `renderSvg(code, options)` → `{ svg, width, height }`; rejects with `ArchScriptError` (`.errors`)
- `check(code)` → list of `{ line, column, message }`, empty when valid
- `defineElement(name?)` registers the web component

## Good to know

- The engine (compiler and layout, about 0.9 MB compressed) loads once, when the first
  diagram is drawn.
- Browsers: Safari 16.4, Chrome 110, Firefox 113 or newer.
- With a Content-Security-Policy: `script-src 'wasm-unsafe-eval'`, `worker-src blob:`,
  `style-src 'unsafe-inline'`.

## Wiki.js

[Wiki.js 3 block](wiki/wikijs-3/) and [Wiki.js 2 script](wiki/wikijs-2/).

## This repository

- [`dist/`](dist/): the published package
- [`examples/`](examples/): HTML, web component, React, Vue, Svelte
- [`wiki/`](wiki/): Wiki.js 2 and 3

Found a problem or missing something? [Open an issue](https://github.com/schlummer13/archscript-diagram/issues).

## License

Free for personal and commercial use, not open source; see [LICENSE.md](LICENSE.md) and
[THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
