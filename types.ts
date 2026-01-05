
export type ProficiencyLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
export type Language = 'EN' | 'CN';
export type InteractionMode = 'Text' | 'Audio';
export type Gender = 'Male' | 'Female';

export interface LingoPalResponse {
  session_info: {
    language: Language;
    level: ProficiencyLevel;
    interaction_mode: InteractionMode;
  };
  responses: {
    spoken_response: string;
    text_feedback: string;
    contextual_practice: string;
  };
  technical_config: {
    gender: Gender;
    tts_params: {
      voice_id: string;
      language_code: string;
      speaking_rate: number;
    };
  };
  dashboard_data: {
    error_detected: string;
    user_gap: string;
    suggested_score: number;
    practice_mode_active?: boolean;
    evaluation_active?: boolean;
    task_completed?: boolean;
    focus?: string;
    scores?: {
      fluency: number;
      accuracy: number;
      vocabulary: number;
      engagement: number;
    };
    frequent_errors?: string[];
    level_progress?: string;
  };
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
  responseDetails?: LingoPalResponse;
}

export interface UserSettings {
  level: ProficiencyLevel;
  targetLanguage: Language;
  interactionMode: InteractionMode;
  gender: Gender;
  digitalHuman: boolean;
}
