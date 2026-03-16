import { useState, useEffect } from 'react';
import { useSpeechRecognition } from '@/hooks';
import { Icon } from '@/shared/ui';

interface WelcomeScreenProps {
  onSubmit: (question: string) => void;
}

export const WelcomeScreen = ({ onSubmit }: WelcomeScreenProps) => {
  const [inputValue, setInputValue] = useState('');
  const speechRecognition = useSpeechRecognition();
  const { isListening, isSupported, startListening, stopListening, transcript } = speechRecognition;

  useEffect(() => {
    if (transcript) {
      setInputValue(transcript);
    }
  }, [transcript]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (inputValue.trim()) {
      onSubmit(inputValue.trim());
    }
  };

  const handleMicClick = () => {
    if (isListening) {
      stopListening();
    } else {
      startListening();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1e3a8a] to-[#1e40af] flex items-center justify-center p-4">
      <div className="max-w-xl w-full space-y-8">
        <div className="flex items-center">
          <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center">
            <Icon name="message" size={20} className="text-white" />
          </div>
        </div>

        <div className="space-y-4">
          <h1 className="text-white text-2xl font-normal">
            Hi there!
          </h1>
          <h2 className="text-white text-4xl font-semibold leading-tight">
            What would you like to know?
          </h2>
          <p className="text-white/70 text-base">
            Use one of the most common prompts below<br />
            or ask your own question
          </p>
        </div>

        <form onSubmit={handleSubmit} className="relative">
          <div className="relative">
            <button
              type="button"
              onClick={handleMicClick}
              disabled={!isSupported}
              className={`absolute left-4 top-1/2 -translate-y-1/2 w-8 h-8 rounded-md flex items-center justify-center transition-all ${
                isListening
                  ? 'bg-red-500 text-white'
                  : isSupported
                  ? 'bg-transparent text-white/70 hover:text-white hover:bg-white/10'
                  : 'bg-transparent text-white/30 cursor-not-allowed'
              }`}
              aria-label={isListening ? 'Stop recording' : 'Start voice input'}
            >
              <Icon name="microphone" size={20} />
            </button>
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Ask whatever you want"
              className="w-full bg-white/10 border border-white/20 rounded-xl pl-14 pr-14 py-4 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/30 transition-all"
              autoFocus
            />
            <button
              type="submit"
              disabled={!inputValue.trim()}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/20 hover:bg-white/30 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg flex items-center justify-center transition-colors"
              aria-label="Submit"
            >
              <Icon name="arrow-right" size={20} className="text-white" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
