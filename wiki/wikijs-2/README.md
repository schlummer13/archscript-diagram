# ArchScript for Wiki.js 2

**Administration → Theme → Code Injection → Head HTML**:

```html
<script src="https://cdn.jsdelivr.net/npm/archscript-diagram@1/dist/archscript.js" defer></script>
```

Then write a code block with the language `archscript` in a Markdown page:

````markdown
```archscript
project Shop
element service "Orders" as orders
element database "Orders DB" as db
relation orders -> db : stores
```
````

`data-colors="true"` on the script tag colors elements, `data-theme="blueprint-dark"` picks a
theme. To host it yourself, put [archscript.js](../../dist/archscript.js) and
[archscript-engine.js](../../dist/archscript-engine.js) in one directory.
