import type { DiagramOptions } from "./index.js";

/** `<div use:archscript={{ code, colors: true }}></div>` */
export declare function archscript(
  node: HTMLElement,
  options: DiagramOptions | string,
): { update(next: DiagramOptions | string): void; destroy(): void };
export default archscript;
