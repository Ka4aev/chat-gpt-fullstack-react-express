import { UseSpeechRecognitionReturn } from '@/types';
import { Icon } from '@/shared/ui';

interface ChatInputProps {
  value: string;
  onChange: (value: string) => void;
  onSend: () => void;
  loading: boolean;
  speechRecognition: UseSpeechRecognitionReturn;
}

export const ChatInput = ({ value, onChange, onSend, loading, speechRecognition }: ChatInputProps) => {
  const { isListening, isSupported, startListening, stopListening } = speechRecognition;

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      onSend();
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
    <div className="space-y-4">
      <label className="block">
        <span className="text-sm font-semibold text-white/90">Message</span>
        <div className="relative mt-2">
          <button
            type="button"
            onClick={handleMicClick}
            disabled={!isSupported}
            title={
              isSupported
                ? isListening ? 'Stop recording' : 'Start voice input'
                : 'SpeechRecognition не поддерживается в этом браузере'
            }
            className={`absolute left-3 top-3 w-8 h-8 rounded-md flex items-center justify-center transition-all z-10 ${
              isListening
                ? 'bg-red-500 text-white'
                : isSupported
                ? 'bg-transparent text-white/70 hover:text-white hover:bg-white/10'
                : 'bg-transparent text-white/30 cursor-not-allowed'
            }`}
          >
            <Icon name="microphone" size={20} />
          </button>
          <textarea
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onKeyDown={handleKeyDown}
            rows={4}
            className="w-full rounded-lg bg-white/10 border border-white/20 pl-12 pr-3 py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/30 backdrop-blur-sm"
            placeholder="Write a message…"
            disabled={loading}
          />
        </div>
      </label>

      <div className="flex items-center gap-2">
        <button
          onClick={onSend}
          disabled={loading || value.trim().length === 0}
          className="px-4 py-2 rounded-lg bg-white/20 text-white font-medium disabled:opacity-50 hover:bg-white/30 transition-colors backdrop-blur-sm"
        >
          {loading ? 'Sending…' : 'Send'}
        </button>
      </div>
    </div>
  );
};
