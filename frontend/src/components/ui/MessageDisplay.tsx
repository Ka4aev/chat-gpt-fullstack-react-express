interface MessageDisplayProps {
  answer: string | null;
  loading?: boolean;
}

export const MessageDisplay = ({ answer, loading }: MessageDisplayProps) => {
  if (answer === null && !loading) return null;

  return (
    <div className="rounded-lg bg-white/10 border border-white/20 p-4 backdrop-blur-sm">
      <h2 className="text-sm font-semibold text-white/90 mb-2">Answer</h2>
      {loading ? (
        <div className="animate-pulse space-y-2">
          <div className="h-4 bg-white/20 rounded w-3/4"></div>
          <div className="h-4 bg-white/20 rounded w-1/2"></div>
        </div>
      ) : (
        <pre className="whitespace-pre-wrap text-white text-sm">{answer}</pre>
      )}
    </div>
  );
};
