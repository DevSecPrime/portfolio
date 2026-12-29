/** Which part of the painted screen belongs to an interest */
export type InterestScene = "wave" | "stars" | "mountain" | "pixels" | "gate";

export interface Interest {
  name: string;
  scene: InterestScene;
}
