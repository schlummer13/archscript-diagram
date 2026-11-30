<script>
  import { archscript } from "archscript-diagram/svelte";

  let code = `project Shop
element service "Orders" as orders
element database "Orders DB" as db
relation orders -> db : stores
`;
</script>

<textarea bind:value={code} rows="8" cols="60"></textarea>
<div use:archscript={{ code, colors: true, height: "auto" }}></div>
