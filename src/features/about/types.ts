export interface AboutContent {
  paragraphs: string[];
  /** The parts of a system the owner builds, from the surface down. Shown in the drawing */
  systemLayers: string[];
  /** Short facts, shown as a label and its value */
  facts: { label: string; value: string }[];
}
