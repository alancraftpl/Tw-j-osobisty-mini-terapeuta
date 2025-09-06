
import { GoogleGenAI, Type } from "@google/genai";
import { JournalEntry, MoodAnalysisResponse } from '../types';

// IMPORTANT: Replace with your actual API key. 
// It's recommended to use environment variables for security.
const API_KEY = process.env.API_KEY;

if (!API_KEY) {
    throw new Error("API_KEY is not set. Please provide your Google Gemini API key.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const analysisSchema = {
    type: Type.OBJECT,
    properties: {
        supportiveResponse: {
            type: Type.STRING,
            description: "A short (1-2 sentences), supportive, and kind response in Polish. Do not ask questions."
        },
        emoji: {
            type: Type.STRING,
            description: "A single, most fitting emoji for the mood. Only the emoji character."
        },
    },
    required: ["supportiveResponse", "emoji"]
};


export async function getMoodAnalysis(mood: string): Promise<MoodAnalysisResponse> {
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `Jesteś empatycznym mini-terapeutą AI. Przeanalizuj nastrój użytkownika i odpowiedz zgodnie ze schematem. Nastrój: "${mood}"`,
            config: {
                responseMimeType: "application/json",
                responseSchema: analysisSchema,
                temperature: 0.7,
            },
        });

        const jsonText = response.text.trim();
        const parsedResponse = JSON.parse(jsonText);
        
        // Basic validation
        if (typeof parsedResponse.supportiveResponse !== 'string' || typeof parsedResponse.emoji !== 'string') {
            throw new Error('Invalid JSON structure from API');
        }

        return {
            supportiveResponse: parsedResponse.supportiveResponse,
            emoji: parsedResponse.emoji
        };

    } catch (error) {
        console.error("Error fetching mood analysis from Gemini API:", error);
        throw new Error("Failed to get mood analysis from AI.");
    }
}

export async function getWeeklySummaryText(entries: JournalEntry[]): Promise<string> {
    if (entries.length === 0) {
        return "Brak wpisów w tym tygodniu do analizy.";
    }

    const moodsString = entries.map(e => `${e.emoji} ${e.mood}`).join('; ');

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `Przeanalizuj listę nastrojów z ostatniego tygodnia: ${moodsString}. Napisz krótkie (1-2 zdania) podsumowanie po polsku, wskazując dominujące uczucia. Np. "W tym tygodniu częściej czułeś się spokojny niż zestresowany."`,
             config: {
                temperature: 0.5,
            },
        });
        
        return response.text.trim();

    } catch (error) {
        console.error("Error fetching weekly summary from Gemini API:", error);
        return "Nie udało się wygenerować podsumowania AI.";
    }
}
