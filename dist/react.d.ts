import type { CSSProperties, ReactElement } from "react";
import type { DiagramOptions } from "./index.js";

export interface ArchScriptDiagramProps extends DiagramOptions {
  className?: string;
  style?: CSSProperties;
}
export declare function ArchScriptDiagram(props: ArchScriptDiagramProps): ReactElement;
export default ArchScriptDiagram;
