import type { DefineComponent } from "vue";
import type { DiagramElement, DiagramOptions, DiagramSyntaxError } from "./index.js";

type Props = Omit<DiagramOptions, "onSelect" | "onRender" | "onError">;
export declare const ArchScriptDiagram: DefineComponent<
  Props, {}, {}, {}, {}, {}, {},
  {
    select: (element: DiagramElement) => boolean;
    render: (info: { nodes: number; edges: number }) => boolean;
    error: (errors: DiagramSyntaxError[]) => boolean;
  }
>;
export default ArchScriptDiagram;
