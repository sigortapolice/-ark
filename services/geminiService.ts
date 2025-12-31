import { GoogleGenAI } from "@google/genai";

const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) return null;
  return new GoogleGenAI({ apiKey });
};

export const generateCongratulatoryMessage = async (winnerNumber: number): Promise<string> => {
  const ai = getClient();
  if (!ai) return "Tebrikler! Şanslı günün!";

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Bir çekiliş yapıldı ve kazanan numara ${winnerNumber}. 
      Bu numara için Türkçe, kısa (maksimum 2 cümle), esprili veya motive edici bir tebrik mesajı ve fal kurabiyesi tarzı bir "günün şans yorumu" yaz. 
      Emoji kullan.`,
      config: {
        thinkingConfig: { thinkingBudget: 0 } 
      }
    });

    return response.text || `Tebrikler ${winnerNumber}! Şans bugün seninle! 🎉`;
  } catch (error) {
    console.error("Gemini Error:", error);
    return `Tebrikler ${winnerNumber}! Şans bugün seninle! 🎉`;
  }
};