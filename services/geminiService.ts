import { GoogleGenAI, Modality } from "@google/genai";

if (!process.env.API_KEY) {
  console.warn("API_KEY environment variable not set. AI features will be disabled.");
}

export const generateProductDescription = async (productName: string, category: string): Promise<string> => {
  if (!process.env.API_KEY) {
    return "ERROR: AI features are disabled because the API key is not configured in the environment.";
  }
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });
  try {
    const prompt = `Generate a compelling and brief e-commerce product description for a product named "${productName}" in the "${category}" category. Focus on its key features and benefits for the customer. Keep it under 50 words and return only the text of the description.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    
    const text = response.text;

    if (!text || text.trim() === '') {
        return "ERROR: The AI model returned an empty description. Please try a different product name or try again later.";
    }

    return text.trim();
  } catch (error) {
    console.error("Error generating description with Gemini API:", error);
    
    let errorString = '';
    try {
        errorString = JSON.stringify(error);
    } catch {
        errorString = String(error);
    }

    if (errorString.includes("RESOURCE_EXHAUSTED") || errorString.toLowerCase().includes('quota')) {
        return "ERROR: AI Request Limit Reached. Your personal Google AI account has exceeded its free daily usage limit. To continue using AI features, please check your Google AI plan and billing settings.";
    }

    if (errorString.toLowerCase().includes('api key not valid')) {
        return "ERROR: The API key is invalid. Please ensure it is configured correctly and has the necessary permissions.";
    }
    
    return `ERROR: Failed to communicate with the AI service. Please check the browser console for more details.`;
  }
};

export const generateProductImage = async (productName: string, category: string): Promise<string> => {
    if (!process.env.API_KEY) {
        return "ERROR: AI features are disabled because the API key is not configured in the environment.";
    }
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });
    try {
        const prompt = `A professional, clean e-commerce product photograph of a "${productName}" from the "${category}" category. The product should be centered on a plain, solid light grey background. Studio lighting.`;
        
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash-image',
            contents: {
                parts: [{ text: prompt }],
            },
            config: {
                responseModalities: [Modality.IMAGE],
            },
        });

        if (response.candidates?.[0]?.finishReason === 'SAFETY') {
            return "ERROR: Image Not Generated. The request was blocked due to the platform's safety policies. Please try a different or more generic product name.";
        }

        const imagePart = response.candidates?.[0]?.content?.parts?.find(part => part.inlineData);
        
        if (imagePart && imagePart.inlineData) {
            return imagePart.inlineData.data;
        }

        return "ERROR: Image Not Generated. The AI did not return an image for this request. Please try rephrasing the product name or try again later.";

    } catch (error) {
        console.error("Error generating image with Gemini API:", error);
    
        let errorString = '';
        try {
            errorString = JSON.stringify(error);
        } catch {
            errorString = String(error);
        }

        if (errorString.includes("RESOURCE_EXHAUSTED") || errorString.toLowerCase().includes('quota')) {
            return "ERROR: AI Request Limit Reached. Your personal Google AI account has exceeded its free daily usage limit. To continue using AI features, please check your Google AI plan and billing settings.";
        }

        if (errorString.toLowerCase().includes('api key not valid')) {
            return "ERROR: Invalid API Key. The configured API key is invalid. Please verify the key and ensure it has the necessary permissions for the Gemini API.";
        }
        
        return `ERROR: AI Service Error. Failed to generate image due to a service issue. Please check your network connection and try again later.`;
    }
};