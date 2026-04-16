type LoadingStateProps = {
  message?: string;
};

export function LoadingState({ message = "Building your trail plan..." }: LoadingStateProps) {
  return (
    <div
      aria-live="polite"
      className="rounded-lg border border-emerald-200 bg-emerald-50 p-5 text-emerald-950"
    >
      <div className="flex items-center gap-3">
        <span className="h-3 w-3 animate-pulse rounded-full bg-emerald-700" />
        <p className="font-medium">{message}</p>
      </div>
    </div>
  );
}
