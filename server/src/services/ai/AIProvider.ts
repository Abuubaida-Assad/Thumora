import type { AIGenerateInput, AIGenerateOutput } from "./types.js";

export interface AIProvider {
  readonly name: string;

  generateThumbnail(input: AIGenerateInput): Promise<AIGenerateOutput>;

  upscale?(imageUrl: string): Promise<AIGenerateOutput>;
  variation?(imageUrl: string, prompt: string): Promise<AIGenerateOutput>;
  backgroundRemoval?(imageUrl: string): Promise<AIGenerateOutput>;
}
