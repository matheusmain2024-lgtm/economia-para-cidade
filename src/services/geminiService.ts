import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export const scanLawsFromImage = async (base64Image: string) => {
  const model = "gemini-3-flash-preview";
  
  const prompt = `
    Analise esta imagem de uma planilha ou lista de leis de um servidor de GTA RP.
    Extraia as leis, crimes ou infrações encontradas.
    Para cada item, identifique:
    1. Nome do crime/lei
    2. Valor da multa (se houver, apenas o número)
    3. Descrição curta ou tempo de prisão
    4. Categoria (ex: Trânsito, Crimes Graves, Crimes Leves)

    Retorne os dados EXATAMENTE no formato JSON solicitado.
  `;

  const response = await ai.models.generateContent({
    model,
    contents: [
      {
        parts: [
          { text: prompt },
          {
            inlineData: {
              mimeType: "image/png",
              data: base64Image.split(',')[1] || base64Image,
            },
          },
        ],
      },
    ],
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING },
            price: { type: Type.NUMBER },
            description: { type: Type.STRING },
            category: { type: Type.STRING },
          },
          required: ["name", "price", "category"],
        },
      },
    },
  });

  try {
    const text = response.text;
    return JSON.parse(text);
  } catch (e) {
    console.error("Erro ao processar resposta do Gemini:", e);
    throw new Error("Não foi possível processar a imagem. Certifique-se de que é uma planilha legível.");
  }
};
