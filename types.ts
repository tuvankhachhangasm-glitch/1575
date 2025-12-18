
export type AIModel = 'gemini-3-pro-image-preview' | 'gemini-2.5-flash-image';
export type AspectRatio = '1:1' | '3:4' | '4:3' | '9:16' | '16:9';
export type Resolution = '1K' | '2K' | '4K';

export interface AppSettings {
  model: AIModel;
  aspectRatio: AspectRatio;
  resolution: Resolution;
  customPrompt: string;
  textOverlay: string;
  language: string;
  fontStyle: string;
}

export interface ImageFile {
  id: string;
  url: string;
  file: File;
  base64: string;
}

export interface GeneratedResult {
  id: string;
  url: string;
  status: 'idle' | 'loading' | 'analyzing' | 'success' | 'error';
  fabricDescription?: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface FashionState {
  models: ImageFile[];
  products: ImageFile[];
  results: GeneratedResult[];
  settings: AppSettings;
  messages: ChatMessage[];
  isVisionStruct: boolean;
  isFaceMasked: boolean;
  isLoading: boolean;
}
