import { useState } from "react";
import { ArchScriptDiagram } from "archscript-diagram/react";

const initial = `project Shop
element service "Orders" as orders
element database "Orders DB" as db
relation orders -> db : stores
`;

export default function App() {
  const [code, setCode] = useState(initial);
  return (
    <>
      <textarea value={code} onChange={(event) => setCode(event.target.value)} rows={8} cols={60} />
      <ArchScriptDiagram code={code} colors height="auto" onSelect={(element) => console.log(element.name)} />
    </>
  );
}
