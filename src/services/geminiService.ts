import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export const getAISuggestions = async (prompt: string, context: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Context: ${context}\n\nUser Question: ${prompt}\n\nAs an RP Economy Expert, provide helpful suggestions for prices, times, or items based on the context above. Be concise and professional.`,
    });

    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Desculpe, tive um problema ao processar sua pergunta. Tente novamente.";
  }
};

export const scanLawsFromImage = async (base64Image: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        {
          inlineData: {
            data: base64Image.split(',')[1],
            mimeType: "image/png",
          },
        },
        {
          text: "Analise esta imagem que contém uma lista de leis/artigos de um servidor de RP. Extraia os dados no formato JSON: [{ name: string, price: number, jailTime: number, bailAmount: number, category: string }]. Se algum campo não estiver claro, use 0 para números e 'Geral' para categoria.",
        },
      ],
    });

    const text = response.text || '[]';
    const jsonMatch = text.match(/\[.*\]/s);
    return jsonMatch ? JSON.parse(jsonMatch[0]) : [];
  } catch (error) {
    console.error("Gemini Scan Error:", error);
    throw new Error("Falha ao escanear imagem. Verifique se o formato está correto.");
  }
};
