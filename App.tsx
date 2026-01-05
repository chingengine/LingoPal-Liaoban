
import React, { useState, useCallback, useRef, useEffect } from 'react';
import Layout from './components/Layout';
import ChatInterface from './components/ChatInterface';
import FeedbackPanel from './components/FeedbackPanel';
import Settings from './components/Settings';
import SessionSetup from './components/SessionSetup';
import PersonaPanel from './components/PersonaPanel';
import { ChatMessage, ProficiencyLevel, Language, Gender, LingoPalResponse } from './types';
import { getLingoPalResponse, generateSpeech, decodeAudioData } from './services/geminiService';
import { VOICE_CONFIGS } from './constants';

const App: React.FC = () => {
  const [sessionStarted, setSessionStarted] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [level, setLevel] = useState<ProficiencyLevel>('A1');
  const [language, setLanguage] = useState<Language>('EN');
  const [gender, setGender] = useState<Gender>('Female');
  const [digitalHuman, setDigitalHuman] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [activeFeedback, setActiveFeedback] = useState<LingoPalResponse | undefined>(undefined);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);

  const initAudioContext = () => {
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    if (audioContextRef.current.state === 'suspended') {
      audioContextRef.current.resume();
    }
  };

  // Check and prompt for API key selection if necessary (for Gemini 3 series)
  const checkApiKey = async () => {
    if (window.aistudio) {
      const hasKey = await window.aistudio.hasSelectedApiKey();
      if (!hasKey) {
        await window.aistudio.openSelectKey();
        // Race condition: assume success after triggering openSelectKey
      }
    }
  };

  const handleApiKeyManagement = async () => {
    if (window.aistudio) {
      await window.aistudio.openSelectKey();
      setErrorMessage(null);
    }
  };

  const playAudio = async (text: string, speakingRate: number = 1.0) => {
    if (!text || digitalHuman) return; // Skip TTS if Digital Human is doing the talking/interface
    initAudioContext();
    setIsSpeaking(true);
    try {
      const voiceName = VOICE_CONFIGS[gender][language];
      const audioData = await generateSpeech(text, voiceName);
      if (audioContextRef.current) {
        const audioBuffer = await decodeAudioData(audioData, audioContextRef.current);
        const source = audioContextRef.current.createBufferSource();
        source.buffer = audioBuffer;
        source.playbackRate.value = speakingRate;
        source.connect(audioContextRef.current.destination);
        source.onended = () => setIsSpeaking(false);
        source.start();
      }
    } catch (err: any) {
      console.error("Audio playback failed:", err);
      setIsSpeaking(false);
    }
  };

  const startConversation = async () => {
    setIsLoading(true);
    setErrorMessage(null);
    try {
      await checkApiKey();
      const openingPrompt = "Please start our session with a warm, natural greeting in our target language.";
      const response = await getLingoPalResponse(openingPrompt, level, language, gender, []);

      const assistantMsg: ChatMessage = {
        id: Date.now().toString(),
        role: 'assistant',
        content: response.responses.spoken_response,
        timestamp: Date.now(),
        responseDetails: response,
      };

      setMessages([assistantMsg]);
      setActiveFeedback(response);
      await playAudio(response.responses.spoken_response, response.technical_config?.tts_params?.speaking_rate || 1.0);
    } catch (error: any) {
      console.error("Error starting session:", error);
      // Reset key selection if entity not found error occurs
      if (error?.message?.includes("Requested entity was not found") && window.aistudio) {
        await window.aistudio.openSelectKey();
      }
      setErrorMessage(error?.message || "Failed to start session.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSendMessage = useCallback(async (text: string) => {
    initAudioContext();
    setErrorMessage(null);
    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: text,
      timestamp: Date.now(),
    };

    setMessages(prev => [...prev, userMsg]);
    setIsLoading(true);

    try {
      await checkApiKey();
      // Important to use a ref or closure-safe way to get previous history including the new userMsg
      setMessages(prev => {
        const history = prev.slice(-10).map(m => ({ role: m.role, content: m.content }));
        getLingoPalResponse(text, level, language, gender, history).then(response => {
          const assistantMsg: ChatMessage = {
            id: (Date.now() + 1).toString(),
            role: 'assistant',
            content: response.responses.spoken_response,
            timestamp: Date.now(),
            responseDetails: response,
          };
          setMessages(current => [...current, assistantMsg]);
          setActiveFeedback(response);
          playAudio(response.responses.spoken_response, response.technical_config?.tts_params?.speaking_rate || 1.0);
          setIsLoading(false);
        }).catch(error => {
          console.error("Message error:", error);
          if (error?.message?.includes("Requested entity was not found") && window.aistudio) {
            window.aistudio.openSelectKey();
          }
          setErrorMessage(error?.message || "Failed to send message.");
          setIsLoading(false);
        });
        return prev;
      });
    } catch (error: any) {
      setIsLoading(false);
      setErrorMessage(error?.message || "Internal error.");
    }
  }, [level, language, gender, digitalHuman]);

  const handleReplayVoice = (text: string) => {
    const msg = messages.find(m => m.content === text || m.responseDetails?.responses.spoken_response === text);
    const rate = msg?.responseDetails?.technical_config?.tts_params?.speaking_rate || 1.0;
    playAudio(text, rate);
  };

  // Fixed handleViewFeedback which was missing and causing compilation error
  const handleViewFeedback = useCallback((response: LingoPalResponse) => {
    setActiveFeedback(response);
  }, []);

  const handleToggleDigitalHuman = () => {
    setDigitalHuman(!digitalHuman);
  };

  return (
    <>
      {errorMessage && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 z-[100] w-full max-w-lg px-4">
          <div className="bg-rose-50 border border-rose-200 text-rose-700 p-4 rounded-2xl shadow-xl flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-rose-500" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1-1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              <span className="text-sm font-bold">{errorMessage}</span>
            </div>
            <button onClick={() => setErrorMessage(null)} className="text-rose-400 hover:text-rose-600">
               <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
            </button>
          </div>
        </div>
      )}

      {!sessionStarted && (
        <SessionSetup 
          level={level}
          setLevel={setLevel}
          language={language}
          setLanguage={setLanguage}
          gender={gender}
          setGender={setGender}
          digitalHuman={digitalHuman}
          setDigitalHuman={setDigitalHuman}
          onStart={async () => {
            initAudioContext();
            setSessionStarted(true);
            await startConversation();
          }}
        />
      )}
      <Layout 
        personaPanel={<PersonaPanel gender={gender} isSpeaking={isSpeaking} isDigitalHumanActive={digitalHuman} />}
        analysisPanel={<FeedbackPanel lastResponse={activeFeedback} onReplayVoice={handleReplayVoice} />}
      >
        <ChatInterface 
          messages={messages} 
          isLoading={isLoading} 
          isSpeaking={isSpeaking}
          gender={gender}
          digitalHuman={digitalHuman}
          onSendMessage={handleSendMessage} 
          onReplayVoice={handleReplayVoice}
          onViewFeedback={handleViewFeedback}
          onToggleDigitalHuman={handleToggleDigitalHuman}
        />
      </Layout>
    </>
  );
};

export default App;
