import { GoogleGenAI } from "@google/genai";

export const getMotivationalMessageForSong = async (song: string, artist: string): Promise<string> => {
    try {
        if (!process.env.API_KEY) {
          throw new Error("API_KEY environment variable not set");
        }
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

        const prompt = `Para um evento de corrida de 5km chamado "CassiBRun", um participante sugeriu a música '${song}' por '${artist}'. Crie uma mensagem curta (1-2 frases), animada e motivacional para confirmar a sugestão. A mensagem deve ser em português.`;
        
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
        });

        return response.text.trim();
    } catch (error) {
        console.error("Error calling Gemini API for motivational message:", error);
        // Return a fallback message
        return "Ótima escolha! Essa música vai botar todo mundo pra correr!";
    }
};