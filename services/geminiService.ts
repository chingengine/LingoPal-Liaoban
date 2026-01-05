
// @google/genai Gemini API service for LingoPal
import { GoogleGenAI, Type, Modality } from "@google/genai";
import { LingoPalResponse, ProficiencyLevel, Language, Gender } from "../types";
import { SYSTEM_PROMPT } from "../constants";

// Exponential backoff retry logic for quota management
async function withRetry<T>(fn: () => Promise<T>, maxRetries: number = 3): Promise<T> {
  let delay = 1000;
  for (let i = 0; i < maxRetries; i++) {
    try {
      return await fn();
    } catch (error: any) {
      const isQuotaError = error?.message?.includes('429') || error?.message?.includes('RESOURCE_EXHAUSTED');
      if (isQuotaError && i < maxRetries - 1) {
        console.warn(`Quota exceeded, retrying in ${delay}ms... (Attempt ${i + 1}/${maxRetries})`);
        await new Promise(resolve => setTimeout(resolve, delay));
        delay *= 2;
        continue;
      }
      throw error;
    }
  }
  return await fn();
}

export const getLingoPalResponse = async (
  userInput: string,
  level: ProficiencyLevel,
  lang: Language,
  gender: Gender,
  history: { role: string; content: string }[]
): Promise<LingoPalResponse> => {
  // Create a new instance right before call to use the most recent API key
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
  const model = 'gemini-3-flash-preview';
  
  const contents = [
    ...history.map(h => ({ role: h.role === 'user' ? 'user' : 'model', parts: [{ text: h.content }] })),
    { role: 'user', parts: [{ text: `Current User Level: ${level}. Target Language: ${lang}. User Gender Preference: ${gender}. User Input: ${userInput}` }] }
  ];

  return withRetry(async () => {
    const response = await ai.models.generateContent({
      model,
      contents: contents as any,
      config: {
        systemInstruction: SYSTEM_PROMPT,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            session_info: {
              type: Type.OBJECT,
              properties: {
                language: { type: Type.STRING },
                level: { type: Type.STRING },
                interaction_mode: { type: Type.STRING }
              },
              required: ["language", "level", "interaction_mode"]
            },
            responses: {
              type: Type.OBJECT,
              properties: {
                spoken_response: { type: Type.STRING },
                text_feedback: { type: Type.STRING },
                contextual_practice: { type: Type.STRING }
              },
              required: ["spoken_response", "text_feedback", "contextual_practice"]
            },
            technical_config: {
              type: Type.OBJECT,
              properties: {
                gender: { type: Type.STRING },
                tts_params: {
                  type: Type.OBJECT,
                  properties: {
                    voice_id: { type: Type.STRING },
                    language_code: { type: Type.STRING },
                    speaking_rate: { type: Type.NUMBER }
                  },
                  required: ["voice_id", "language_code", "speaking_rate"]
                }
              },
              required: ["gender", "tts_params"]
            },
            dashboard_data: {
              type: Type.OBJECT,
              properties: {
                error_detected: { type: Type.STRING },
                user_gap: { type: Type.STRING },
                suggested_score: { type: Type.NUMBER },
                practice_mode_active: { type: Type.BOOLEAN },
                evaluation_active: { type: Type.BOOLEAN },
                task_completed: { type: Type.BOOLEAN },
                focus: { type: Type.STRING },
                scores: {
                  type: Type.OBJECT,
                  properties: {
                    fluency: { type: Type.NUMBER },
                    accuracy: { type: Type.NUMBER },
                    vocabulary: { type: Type.NUMBER },
                    engagement: { type: Type.NUMBER }
                  }
                },
                frequent_errors: { type: Type.ARRAY, items: { type: Type.STRING } },
                level_progress: { type: Type.STRING }
              },
              required: ["error_detected", "user_gap", "suggested_score"]
            }
          },
          required: ["session_info", "responses", "technical_config", "dashboard_data"]
        },
        temperature: 0.7,
      },
    });

    try {
      // Accessing text property directly as per latest SDK guidelines
      const text = response.text;
      if (!text) throw new Error("Empty response");
      return JSON.parse(text);
    } catch (e) {
      console.error("Parse failed:", e);
      throw new Error("Invalid response format.");
    }
  });
};

export const generateSpeech = async (text: string, voiceName: string): Promise<ArrayBuffer> => {
  // Create a new instance right before call to use the most recent API key
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
  const model = 'gemini-2.5-flash-preview-tts';
  
  return withRetry(async () => {
    const response = await ai.models.generateContent({
      model,
      contents: [{ parts: [{ text }] }],
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName },
          },
        },
      },
    });

    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (!base64Audio) throw new Error("No audio generated");

    return decodeBase64ToArrayBuffer(base64Audio);
  });
};

// PCM decoding for raw audio streams returned by Gemini
function decodeBase64ToArrayBuffer(base64: string): ArrayBuffer {
  const binaryString = window.atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes.buffer;
}

export async function decodeAudioData(
  data: ArrayBuffer,
  ctx: AudioContext,
  sampleRate: number = 24000,
  numChannels: number = 1
): Promise<AudioBuffer> {
  const dataInt16 = new Int16Array(data);
  const frameCount = dataInt16.length / numChannels;
  const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);

  for (let channel = 0; channel < numChannels; channel++) {
    const channelData = buffer.getChannelData(channel);
    for (let i = 0; i < frameCount; i++) {
      channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
    }
  }
  return buffer;
}
