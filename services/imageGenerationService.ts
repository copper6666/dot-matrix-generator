/**
 * 图片生成服务
 * 使用 Google Gemini API
 */

import { GoogleGenAI } from "@google/genai";

export interface ImageGenerationOptions {
  prompt: string;
  width?: number;
  height?: number;
}

const GEMINI_API_KEY = 'AIzaSyBwIBCIj6iy3O7NBuhOqA549oOvro8BUeY';

const getGeminiClient = () => {
  return new GoogleGenAI({ apiKey: GEMINI_API_KEY });
};

/**
 * 使用 Google Gemini API 生成图片
 */
const generateImageWithGemini = async (options: ImageGenerationOptions): Promise<string> => {
  try {
    const ai = getGeminiClient();
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: options.prompt,
    });

    // 提取生成的图片（base64）
    if (response.candidates && response.candidates.length > 0) {
      for (const part of response.candidates[0].content.parts || []) {
        if (part.inlineData) {
          return `data:image/png;base64,${part.inlineData.data}`;
        }
        if (part.text) {
          // 如果返回的是文本，可能是错误信息
          console.warn("API returned text instead of image:", part.text);
        }
      }
    }

    throw new Error("No image generated in response");
  } catch (error: any) {
    console.error("Gemini API 生成失败:", error);
    
    // 处理配额错误
    if (error.status === 429 || error.code === 429 || error.message?.includes('429') || error.message?.includes('quota')) {
      throw new Error(
        "API 配额已用完（429 错误）\n\n" +
        "可能的原因：\n" +
        "1. 免费配额已用完\n" +
        "2. 请求频率过高\n\n" +
        "解决方案：\n" +
        "1. 等待一段时间后重试\n" +
        "2. 检查配额使用情况：https://aistudio.google.com/usage"
      );
    }
    
    throw new Error(error.message || '生成图片失败');
  }
};

/**
 * 生成图片（使用 Gemini API）
 */
export const generateImage = async (options: ImageGenerationOptions): Promise<string> => {
  return await generateImageWithGemini(options);
};
