export enum AspectRatio {
  LANDSCAPE = '16:9',
  PORTRAIT = '9:16'
}

export interface VideoState {
  isLoading: boolean;
  videoUrl: string | null;
  error: string | null;
  statusMessage: string;
}

export interface GenerateVideoParams {
  imageBase64: string;
  mimeType: string;
  prompt: string;
  aspectRatio: AspectRatio;
}
