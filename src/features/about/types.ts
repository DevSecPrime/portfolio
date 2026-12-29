export interface AboutContent {
  /** The saying that gives the section its theme */
  proverb: { japanese: string; reading: string; meaning: string };
  /** One large sentence about the owner's work */
  statement: string;
  approach: { title: string; text: string }[];
  /** Short facts, shown as a label and its value */
  facts: { label: string; value: string }[];
}
