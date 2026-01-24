import { GoogleGenAI, Type, Schema } from "@google/genai";
import { EffectConfig } from '../types';

const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key not found");
  }
  return new GoogleGenAI({ apiKey });
};

export const generateConfigFromPrompt = async (prompt: string, currentConfig: EffectConfig): Promise<Partial<EffectConfig>> => {
  try {
    const ai = getClient();
    
    const responseSchema: Schema = {
      type: Type.OBJECT,
      properties: {
        gridSize: { type: Type.NUMBER, description: "Spacing between dots (4-50). Lower is higher res." },
        dotScale: { type: Type.NUMBER, description: "Size multiplier (0.1-2.0)." },
        shape: { type: Type.STRING, description: "Shape of the dot", enum: ["circle", "square"] },
        colorMode: { type: Type.STRING, description: "Coloring mode", enum: ["mono", "original"] },
        dotColor: { type: Type.STRING, description: "Hex color for dots (if mono)" },
        backgroundColor: { type: Type.STRING, description: "Hex background color" },
        transparentBackground: { type: Type.BOOLEAN, description: "If true, background is transparent" },
        invert: { type: Type.BOOLEAN, description: "Whether to invert brightness mapping" },
        threshold: { type: Type.NUMBER, description: "Cutoff for visibility (0-255)" },
        brightness: { type: Type.NUMBER, description: "Image brightness adjustment (-100 to 100)" },
        contrast: { type: Type.NUMBER, description: "Image contrast adjustment (-100 to 100)" },
        gamma: { type: Type.NUMBER, description: "Image gamma correction (0.1 to 3.0)" },
        smoothing: { type: Type.NUMBER, description: "Blur radius for smoothing (0-10)" }
      },
      required: ["gridSize", "dotScale", "colorMode", "dotColor", "backgroundColor"]
    };

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Generate a 'Dot Matrix' or 'Halftone' visual style configuration based on this mood: "${prompt}".
      
      Parameters:
      - gridSize: High (20+) for abstract/blocky, Low (4-8) for detailed.
      - colorMode: 'original' for photos, 'mono' for artistic/retro.
      
      Return valid JSON matching the schema.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema
      }
    });

    if (response.text) {
      return JSON.parse(response.text);
    }
    return {};

  } catch (error) {
    console.error("Failed to generate config:", error);
    throw error;
  }
};