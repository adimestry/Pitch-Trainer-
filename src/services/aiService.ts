import { GoogleGenAI, Type } from "@google/genai";
import { EvaluationResult } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function evaluatePitch(pitchText: string): Promise<EvaluationResult> {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Evaluate the following startup pitch. Be critical but constructive.
    
    Pitch: "${pitchText}"`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          scores: {
            type: Type.OBJECT,
            properties: {
              clarity: { type: Type.INTEGER, description: "0-10 score" },
              problem: { type: Type.INTEGER, description: "0-10 score" },
              market: { type: Type.INTEGER, description: "0-10 score" },
              excitement: { type: Type.INTEGER, description: "0-10 score" },
              credibility: { type: Type.INTEGER, description: "0-10 score" },
            },
            required: ["clarity", "problem", "market", "excitement", "credibility"],
          },
          feedback: {
            type: Type.OBJECT,
            properties: {
              clarity: { type: Type.STRING },
              problem: { type: Type.STRING },
              market: { type: Type.STRING },
              excitement: { type: Type.STRING },
              credibility: { type: Type.STRING },
            },
            required: ["clarity", "problem", "market", "excitement", "credibility"],
          },
          overall_grade: { type: Type.STRING, description: "A, B, C, D, or F" },
          verdict: { type: Type.STRING, description: "One-line punchy verdict" },
          top_improvement: { type: Type.STRING, description: "The single most important thing to fix" },
        },
        required: ["scores", "feedback", "overall_grade", "verdict", "top_improvement"],
      },
      systemInstruction: "You are a premium startup advisor. You evaluate pitches for clarity, problem definition, market opportunity, excitement, and credibility. Your tone is serious, editorial, and precise. You provide scores from 0-10 and a letter grade from A-F.",
    },
  });

  const result = JSON.parse(response.text || "{}");
  return {
    ...result,
    timestamp: Date.now(),
    pitch_text: pitchText,
  };
}
