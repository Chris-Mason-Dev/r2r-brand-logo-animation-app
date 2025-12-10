import { GoogleGenAI } from "@google/genai";
import { GenerateVideoParams } from "../types";

// Helper to ensure API key selection
export const ensureApiKey = async (): Promise<string> => {
  const hasKey = await window.aistudio.hasSelectedApiKey();
  if (!hasKey) {
    await window.aistudio.openSelectKey();
    // Re-check after dialog interaction
    const check = await window.aistudio.hasSelectedApiKey();
    if (!check) {
      throw new Error("API Key selection is required to use this feature.");
    }
  }
  return process.env.API_KEY || '';
};

export const generateVeoVideo = async (params: GenerateVideoParams, onStatusUpdate: (msg: string) => void): Promise<string> => {
  const apiKey = await ensureApiKey();
  const ai = new GoogleGenAI({ apiKey });

  onStatusUpdate("Initializing creative sequence...");

  let operation = await ai.models.generateVideos({
    model: 'veo-3.1-fast-generate-preview',
    prompt: params.prompt,
    image: {
      imageBytes: params.imageBase64,
      mimeType: params.mimeType,
    },
    config: {
      numberOfVideos: 1,
      resolution: '720p', // standard for preview
      aspectRatio: params.aspectRatio
    }
  });

  onStatusUpdate("Forging video content (this may take a minute)...");

  // Polling loop
  while (!operation.done) {
    await new Promise(resolve => setTimeout(resolve, 5000)); // Poll every 5 seconds
    operation = await ai.operations.getVideosOperation({ operation: operation });
    if (!operation.done) {
        onStatusUpdate("Rendering frames...");
    }
  }

  if (operation.error) {
    throw new Error(`Generation failed: ${operation.error.message || 'Unknown error'}`);
  }

  const generatedVideo = operation.response?.generatedVideos?.[0];
  if (!generatedVideo?.video?.uri) {
    throw new Error("No video URI returned from the model.");
  }

  onStatusUpdate("Finalizing download...");
  
  // Fetch the actual video bytes
  const downloadLink = generatedVideo.video.uri;
  const response = await fetch(`${downloadLink}&key=${apiKey}`);
  
  if (!response.ok) {
     throw new Error(`Failed to download video: ${response.statusText}`);
  }

  const blob = await response.blob();
  return URL.createObjectURL(blob);
};
