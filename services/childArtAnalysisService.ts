import { GoogleGenAI, Type, Schema } from "@google/genai";

const getClient = () => {
  // 优先使用用户提供的 API key
  const apiKey = 'AIzaSyBwIBCIj6iy3O7NBuhOqA549oOvro8BUeY'
    || import.meta.env.VITE_GEMINI_API_KEY 
    || import.meta.env.GEMINI_API_KEY
    || (typeof window !== 'undefined' ? localStorage.getItem('GEMINI_API_KEY') : null)
    || process.env.VITE_GEMINI_API_KEY
    || process.env.GEMINI_API_KEY;
    
  if (!apiKey) {
    throw new Error("Gemini API Key not found");
  }
  
  try {
    return new GoogleGenAI({ apiKey });
  } catch (error: any) {
    console.error('创建 Gemini 客户端失败:', error);
    throw new Error(`初始化 Gemini API 失败: ${error.message}`);
  }
};

export interface ChildArtAnalysisResult {
  description: string; // 画作描述
  elements: string[]; // 识别出的元素（人物、动物、物体等）
  colors: {
    dominant: string[]; // 主要颜色
    emotional: string; // 颜色情感分析
  };
  composition: {
    layout: string; // 构图分析
    size: string; // 元素大小分析
    position: string; // 位置分析
  };
  psychological: {
    emotions: string[]; // 表达的情感
    traits: string[]; // 性格特征
    concerns: string[]; // 可能的关注点
    strengths: string[]; // 优势
    suggestions: string[]; // 建议
  };
  ageAppropriate: string; // 是否符合年龄特征
  overall: string; // 总体评价
}

/**
 * 分析儿童画作并进行心理分析
 * @param imageBase64 画作的 base64 编码图片
 * @param childAge 儿童年龄（可选，用于更准确的分析）
 * @param childGender 儿童性别（可选）
 * @returns 分析结果
 */
export const analyzeChildArt = async (
  imageBase64: string,
  childAge?: number,
  childGender?: string
): Promise<ChildArtAnalysisResult> => {
  try {
    const ai = getClient();
    
    // 构建提示词
    const ageInfo = childAge ? `儿童年龄：${childAge}岁。` : '';
    const genderInfo = childGender ? `儿童性别：${childGender}。` : '';
    
    const prompt = `请分析这张儿童画作，并提供专业的心理分析。

${ageInfo}${genderInfo}

请从以下方面进行分析：
1. **画作描述**：详细描述画作的内容、主题、场景
2. **识别元素**：列出画作中出现的主要元素（人物、动物、物体、场景等）
3. **颜色分析**：
   - 主要使用的颜色
   - 颜色所表达的情感意义
4. **构图分析**：
   - 画面布局（居中、偏左、偏右等）
   - 元素大小（是否过大或过小）
   - 元素位置（是否在特定区域）
5. **心理分析**：
   - 画作表达的情感（快乐、焦虑、愤怒、平静等）
   - 可能反映的性格特征
   - 需要关注的潜在问题
   - 孩子的优势和长处
   - 给家长的建议
6. **年龄特征**：评估画作是否符合该年龄段的发展特征
7. **总体评价**：综合性的评价和建议

请以专业、客观、温和的语气进行分析，避免过度解读。记住这只是一个参考工具，不能替代专业心理咨询。`;

    const responseSchema: Schema = {
      type: Type.OBJECT,
      properties: {
        description: {
          type: Type.STRING,
          description: "详细描述画作的内容、主题、场景"
        },
        elements: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
          description: "识别出的主要元素列表（人物、动物、物体等）"
        },
        colors: {
          type: Type.OBJECT,
          properties: {
            dominant: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "主要使用的颜色列表"
            },
            emotional: {
              type: Type.STRING,
              description: "颜色所表达的情感意义分析"
            }
          },
          required: ["dominant", "emotional"]
        },
        composition: {
          type: Type.OBJECT,
          properties: {
            layout: {
              type: Type.STRING,
              description: "画面布局分析（居中、偏左、偏右等）"
            },
            size: {
              type: Type.STRING,
              description: "元素大小分析（是否过大或过小）"
            },
            position: {
              type: Type.STRING,
              description: "元素位置分析（是否在特定区域）"
            }
          },
          required: ["layout", "size", "position"]
        },
        psychological: {
          type: Type.OBJECT,
          properties: {
            emotions: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "画作表达的情感列表"
            },
            traits: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "可能反映的性格特征列表"
            },
            concerns: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "需要关注的潜在问题列表（如果没有则返回空数组）"
            },
            strengths: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "孩子的优势和长处列表"
            },
            suggestions: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "给家长的建议列表"
            }
          },
          required: ["emotions", "traits", "concerns", "strengths", "suggestions"]
        },
        ageAppropriate: {
          type: Type.STRING,
          description: "评估画作是否符合该年龄段的发展特征"
        },
        overall: {
          type: Type.STRING,
          description: "综合性的评价和建议"
        }
      },
      required: ["description", "elements", "colors", "composition", "psychological", "ageAppropriate", "overall"]
    };

    // 移除 base64 前缀（如果有）
    const imageData = imageBase64.replace(/^data:image\/\w+;base64,/, "");

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: [
        {
          inlineData: {
            mimeType: "image/png",
            data: imageData
          }
        },
        prompt
      ],
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema
      }
    });

    if (response.text) {
      const result = JSON.parse(response.text) as ChildArtAnalysisResult;
      return result;
    }

    throw new Error("未能获取分析结果");
  } catch (error: any) {
    console.error("分析儿童画作失败:", error);
    
    // 处理配额错误
    if (error.status === 429 || error.code === 429 || error.message?.includes('429') || error.message?.includes('quota')) {
      const quotaError = new Error(
        "API 配额已用完（429 错误）\n\n" +
        "可能的原因：\n" +
        "1. 免费配额已用完\n" +
        "2. 所在地区不支持免费层\n" +
        "3. 请求频率过高\n\n" +
        "解决方案：\n" +
        "1. 检查配额使用情况：https://aistudio.google.com/usage\n" +
        "2. 等待一段时间后重试\n" +
        "3. 启用付费计划以获取更高配额：https://aistudio.google.com/api-keys"
      );
      quotaError.name = "QuotaExceededError";
      throw quotaError;
    }
    
    if (error.message) {
      throw new Error(`分析失败: ${error.message}`);
    }
    
    throw error;
  }
};
