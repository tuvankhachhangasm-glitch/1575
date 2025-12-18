
import { GoogleGenAI } from "@google/genai";
import { AppSettings, ChatMessage } from "../types";

export const generateFashionImage = async (
  modelImageBase64: string,
  productImageBase64: string,
  settings: AppSettings,
  isVisionStruct: boolean,
  isFaceMasked: boolean
): Promise<string> => {
  // Always create a new instance to use the latest process.env.API_KEY per guidelines
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `
    Task: High-Fidelity Virtual Try-on and Fashion Visualization.
    
    Detailed Parameters:
    - [fabric_texture]: Perform an deep analysis of the garment's textile. Preserve the exact weave, sheen, opacity, and tactile depth.
    - [garment_fit]: The garment must wrap naturally around the model's unique body structure, accounting for volume, stretch, and anatomical contours.

    Instructions:
    1. Extract the garment from the Product Image and realistically overlay it onto the model from the Model Image.
    2. Emphasize Natural Draping: The fabric must react realistically to gravity and the model's pose, featuring natural folds, creases, and tension points.
    3. Texture Preservation: Maintain 100% fidelity of the original garment's patterns, material properties, and hardware (e.g., buttons, stitching).
    4. Lighting Integration: Ensure the shadows and highlights on the newly applied garment match the existing studio lighting in the model image.
    ${isVisionStruct ? "5. Advanced VisionStruct: Utilize structural analysis to ensure perfect anatomical alignment and realistic fabric tension." : ""}
    ${isFaceMasked ? "6. Privacy Mode: Apply a professional artistic blur or mask to the model's face." : "6. Model Presentation: Maintain the model's facial features and expression with high clarity."}
    7. Additional Style Context: ${settings.customPrompt}
    8. Output: Return the final high-resolution composite image.
  `;

  try {
    const response = await ai.models.generateContent({
      model: settings.model,
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: "image/png",
              data: modelImageBase64.split(',')[1] || modelImageBase64,
            },
          },
          {
            inlineData: {
              mimeType: "image/png",
              data: productImageBase64.split(',')[1] || productImageBase64,
            },
          },
          { text: prompt },
        ],
      },
      config: {
        imageConfig: {
          aspectRatio: settings.aspectRatio,
          imageSize: settings.model === 'gemini-3-pro-image-preview' ? settings.resolution : '1K',
        }
      },
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
  } catch (error: any) {
    // Handle permissions or entity not found errors by re-prompting for key selection
    if (error.message?.includes("403") || error.message?.includes("permission") || error.message?.includes("Requested entity was not found")) {
      throw new Error("PERMISSION_DENIED: Please select a valid API Key with billing enabled.");
    }
    throw error;
  }

  throw new Error("No image data returned from Gemini");
};

export const analyzeFabric = async (imageBase64: string): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = "Identify the fabric type, texture details, and provide 2 brief styling suggestions for this garment. Keep the response professional and concise (under 40 words).";

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: "image/png",
              data: imageBase64.split(',')[1] || imageBase64,
            },
          },
          { text: prompt },
        ],
      },
    });

    return response.text || "Fabric analysis completed.";
  } catch (error) {
    console.error("Fabric analysis error:", error);
    return "Could not complete fabric analysis.";
  }
};

export const chatWithStylist = async (messages: ChatMessage[]): Promise<string> => {
  // Use named parameter and direct environment variable access
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const chat = ai.chats.create({
    model: 'gemini-3-flash-preview',
    config: {
      systemInstruction: `You are the Lead Stylist at AI Fashion Studio. 
      You are an expert in haute couture, street fashion, and virtual garment technology. 
      Be professional, inspiring, and concise. Help users choose styles, understand how to upload images, 
      or give them creative prompts for the AI generator.`,
    },
  });

  const lastMessage = messages[messages.length - 1].text;
  // chat.sendMessage correctly takes a message object
  const response = await chat.sendMessage({ message: lastMessage });
  
  return response.text || "I'm sorry, I couldn't process that request.";
};
