import { ChatMessage } from '@/types';

interface ChatHistoryProps {
  history: ChatMessage[];
  onClear: () => void;
}

export const ChatHistory = ({ history, onClear }: ChatHistoryProps) => {
  if (history.length === 0) return null;

  return (
    <div className="rounded-lg border border-white/20 p-4 bg-white/10 backdrop-blur-sm">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-sm font-semibold text-white/90">History (cookies)</h2>
        <button
          type="button"
          onClick={onClear}
          className="px-3 py-1 rounded-lg border border-white/20 text-white text-sm hover:bg-white/10 transition-colors"
        >
          Clear
        </button>
      </div>
      <div className="space-y-3">
        {history.map((item) => (
          <div key={item.timestamp} className="text-sm">
            <div className="font-medium text-white">You</div>
            <div className="text-white/80 whitespace-pre-wrap">{item.question}</div>
            <div className="mt-2 font-medium text-white">AI</div>
            <div className="text-white/80 whitespace-pre-wrap">{item.answer}</div>
            <div className="mt-3 h-px bg-white/20" />
          </div>
        ))}
      </div>
    </div>
  );
};
