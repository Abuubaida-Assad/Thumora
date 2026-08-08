export interface IGeminiGenerateRequest {
  prompt: string;
}

export interface IGeminiGenerateResponse {
  enhancedPrompt: string;
  titleSuggestions: string[];
  textOverlay: string;
  style: string;
  lighting: string;
  composition: string;
  colorPalette: string[];
}

export interface IGeminiError {
  message: string;
  code: string;
  status: number;
}
