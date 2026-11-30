export interface DiagramColors {
  /** Any CSS colour or `var(--name)`; "transparent" lets the page show through. */
  background?: string;
  nodeFill?: string;
  nodeStroke?: string;
  text?: string;
  muted?: string;
  edge?: string;
  edgeLabelFill?: string;
  containerFill?: string;
  containerStroke?: string;
  accent?: string;
  /** Colour per element kind, e.g. `{ service: "#2563eb" }`. */
  kinds?: Record<string, string>;
  /** Colour per category, e.g. `{ datastore: "#7c3aed" }`. */
  categories?: Record<string, string>;
}

export type Theme = "auto" | "light" | "dark" | "blueprint-light" | "blueprint-dark";

export interface DiagramSyntaxError {
  line: number;
  column: number;
  message: string;
}

export interface DiagramElement {
  id: string;
  kind: string;
  name: string;
  properties: Record<string, string>;
  tags: string[];
}

export interface RenderOptions {
  /** Default "auto": follows the page's or the system's dark mode. */
  theme?: Theme;
  /** Replaces the dark-mode detection of theme "auto". */
  isDark?: () => boolean;
  /** `true` colours elements by category; an object sets your own colours. */
  colors?: boolean | DiagramColors;
  /** Replaces `colors` while the theme is dark. */
  darkColors?: boolean | DiagramColors;
  fontFamily?: string;
  direction?: "down" | "right";
  detail?: "compact" | "normal" | "full";
  /** Name of a `flow` to highlight. */
  flow?: string | null;
  title?: string;
}

export interface DiagramOptions extends RenderOptions {
  /** ArchScript source. */
  code?: string;
  /** Pixels, a CSS length, or "auto" to follow the diagram's proportions. Default 440. */
  height?: number | string;
  /** Zoom buttons. Default true. */
  toolbar?: boolean;
  /** Button that shows the source. Default false. */
  showCode?: boolean;
  /** Info card on hover. Default true. */
  hover?: boolean;
  /** Frame around the diagram. Default true. */
  border?: boolean;
  /** Load the engine only when the diagram comes near the viewport. Default: true for the web component. */
  lazy?: boolean;
  /** Language of the buttons and messages. Default: the page's language. */
  lang?: "en" | "de";
  onSelect?: (element: DiagramElement) => void;
  onRender?: (info: { nodes: number; edges: number }) => void;
  onError?: (errors: DiagramSyntaxError[]) => void;
}

export declare class Diagram {
  constructor(target: Element | DocumentFragment, options: DiagramOptions);
  /** Resolves after the first render (also when the code has errors). */
  readonly ready: Promise<void>;
  /** Changes code and/or options and redraws. */
  update(changes: Partial<DiagramOptions>): Promise<void>;
  zoomIn(): void;
  zoomOut(): void;
  fit(): void;
  /** The current diagram as a standalone SVG string. */
  toSvg(): Promise<string>;
  destroy(): void;
}

/** Draws a diagram into an element or the first match of a CSS selector. */
export declare function createDiagram(target: Element | DocumentFragment | string, options?: DiagramOptions | string): Diagram;

/** Renders a standalone SVG (browser only). Rejects with ArchScriptError for invalid syntax. */
export declare function renderSvg(code: string, options?: RenderOptions): Promise<{ svg: string; width: number; height: number }>;

/** Checks the syntax; an empty list means the code is valid. */
export declare function check(code: string): Promise<DiagramSyntaxError[]>;

export declare class ArchScriptError extends Error {
  readonly errors: DiagramSyntaxError[];
}

/** `<archscript-diagram>` */
export declare class ArchScriptElement extends HTMLElement {
  code: string;
  options: Partial<DiagramOptions>;
  zoomIn(): void;
  zoomOut(): void;
  fit(): void;
  toSvg(): Promise<string>;
}

/** Registers the custom element (default name `archscript-diagram`). */
export declare function defineElement(name?: string): void;

declare global {
  interface HTMLElementTagNameMap {
    "archscript-diagram": ArchScriptElement;
  }
}
