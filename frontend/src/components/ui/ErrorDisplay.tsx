interface ErrorDisplayProps {
  message: string;
  onDismiss?: () => void;
}

export const ErrorDisplay = ({ message, onDismiss }: ErrorDisplayProps) => {
  return (
    <div className="rounded-lg bg-red-500/20 border border-red-400/30 p-3 text-sm text-red-200 flex items-start justify-between backdrop-blur-sm">
      <span>{message}</span>
      {onDismiss && (
        <button
          onClick={onDismiss}
          className="ml-2 text-red-300 hover:text-red-100"
          aria-label="Dismiss error"
        >
          ×
        </button>
      )}
    </div>
  );
};
