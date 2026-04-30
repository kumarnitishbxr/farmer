import Button from "./Button";

function ErrorState({ message, onRetry }) {
  return (
    <div className="rounded-3xl border border-rose-500/20 bg-rose-500/10 p-5 text-rose-100">
      <p className="font-medium">Something went wrong</p>
      <p className="mt-2 text-sm text-rose-100/80">{message}</p>
      {onRetry && (
        <Button variant="secondary" className="mt-4" onClick={onRetry}>
          Try again
        </Button>
      )}
    </div>
  );
}

export default ErrorState;
