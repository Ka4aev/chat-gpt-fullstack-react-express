import { useEffect, useState } from 'react';
import { useChatHistory, useSpeechRecognition, useChat } from '@/hooks';
import { ChatInput, ChatHistory, WelcomeScreen } from '@/components/chat';
import { ErrorDisplay, MessageDisplay } from '@/components/ui';

export const ChatContainer = () => {
  const [input, setInput] = useState('');
  const [currentAnswer, setCurrentAnswer] = useState<string | null>(null);
  const [showWelcome, setShowWelcome] = useState(true);

  const { history, addMessage, clearHistory } = useChatHistory();
  const speechRecognition = useSpeechRecognition();

  const { loading, error, sendMessage, clearError } = useChat((question, answer) => {
    setCurrentAnswer(answer);
    addMessage(question, answer);
    setInput('');
  });

  useEffect(() => {
    if (speechRecognition.transcript) {
      setInput(speechRecognition.transcript);
    }
  }, [speechRecognition.transcript]);

  const handleSend = (question?: string) => {
    const messageToSend = question || input;
    if (messageToSend.trim()) {
      setShowWelcome(false);
      sendMessage(messageToSend);
    }
  };

  if (showWelcome && history.length === 0) {
    return <WelcomeScreen onSubmit={handleSend} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1e3a8a] to-[#1e40af] flex items-center justify-center p-4">
      <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl p-6 sm:p-8 max-w-2xl w-full border border-white/20">
        <h1 className="text-3xl font-bold text-white mb-6 text-center">
          Chat
        </h1>

        <div className="space-y-4">
          <ChatInput
            value={input}
            onChange={setInput}
            onSend={() => handleSend()}
            loading={loading}
            speechRecognition={speechRecognition}
          />

          {(error || speechRecognition.error) && (
            <ErrorDisplay
              message={error || speechRecognition.error || ''}
              onDismiss={clearError}
            />
          )}

          <MessageDisplay answer={currentAnswer} loading={loading} />

          <ChatHistory history={history} onClear={clearHistory} />

          {speechRecognition.isListening && (
            <div className="text-sm text-white/70 text-center">
              Listening…
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
