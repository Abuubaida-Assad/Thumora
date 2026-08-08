export interface AIGenerateInput {
  prompt: string;
  style?: string;
  aspectRatio?: string;
  negativePrompt?: string;
  seed?: number;
  numImages?: number;
}

export interface AIGenerateOutput {
  images: { url: string; width: number; height: number; contentType: string }[];
  model: string;
  provider: string;
  generationTime: number;
  requestId: string;
  seed: number;
}
