
import { GoogleGenAI, Type } from "@google/genai";
import { PlayerProfile } from "./types";

export const generatePlayerInsights = async (player: PlayerProfile): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const prompt = `Analyze this basketball player's stats and provide a short coaching recommendation (2-3 sentences):
  Name: ${player.name}
  Position: ${player.position}
  PPG: ${player.avgPts}, RPG: ${player.avgReb}, APG: ${player.avgAst}
  FG%: ${player.seasonStats.fg_pct}, 3PT%: ${player.seasonStats.three_p_pct}
  Identify strengths and areas for improvement.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        temperature: 0.7,
        topP: 0.8,
      }
    });
    return response.text || "No insight available.";
  } catch (error) {
    console.error("AI Insight Error:", error);
    return "Gagal menghasilkan rekomendasi.";
  }
};
