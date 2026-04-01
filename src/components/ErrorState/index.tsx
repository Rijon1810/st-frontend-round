import { AlertCircle, RefreshCw } from 'lucide-react';

interface ErrorStateProps {
  error: string;
  onRetry: () => void;
}

export function ErrorState({ error, onRetry }: ErrorStateProps) {
  return (
    <div
      className="glass-panel flex flex-col items-center justify-center py-16 px-8 text-center"
      role="alert"
    >
      <AlertCircle
        size={44}
        color="var(--error)"
        className="mb-4"
        aria-hidden="true"
      />
      <h2 className="text-xl font-semibold mb-2">
        Could not load products
      </h2>
      <p className="text-text-muted max-w-md mb-6 text-sm">{error}</p>
      <button
        className="btn-primary flex items-center gap-2"
        onClick={onRetry}
      >
        <RefreshCw size={15} aria-hidden="true" />
        Try Again
      </button>
    </div>
  );
}
