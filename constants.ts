
import { AppSettings, AspectRatio, AIModel, Resolution } from './types';

export const DEFAULT_SETTINGS: AppSettings = {
  model: 'gemini-3-pro-image-preview',
  aspectRatio: '1:1',
  resolution: '1K',
  customPrompt: 'Hyper-realistic fashion photography, studio lighting, highly detailed fabric texture, professional model pose.',
  textOverlay: '',
  language: 'Vietnamese',
  fontStyle: 'Modern Sans',
};

export const ASPECT_RATIOS: AspectRatio[] = ['1:1', '3:4', '4:3', '9:16', '16:9'];
export const RESOLUTIONS: Resolution[] = ['1K', '2K', '4K'];
export const LANGUAGES = ['Vietnamese', 'English', 'French', 'Italian', 'Japanese'];
export const FONT_STYLES = ['Modern Sans', 'Elegant Serif', 'Futuristic Bold', 'Handwritten', 'Minimalist'];

export const MODELS: { label: string; value: AIModel; description: string }[] = [
  { 
    label: 'Nano Banana Pro', 
    value: 'gemini-3-pro-image-preview', 
    description: 'Chất lượng cao nhất, hỗ trợ 4K & Google Search.' 
  },
  { 
    label: 'Nano Banana Basic', 
    value: 'gemini-2.5-flash-image', 
    description: 'Tốc độ cực nhanh, phù hợp cho phác thảo nhanh.' 
  },
];
