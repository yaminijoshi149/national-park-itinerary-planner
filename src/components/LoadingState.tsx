type LoadingStateProps = {
  message?: string;
};

export function LoadingState({ message = "Building your trail plan..." }: LoadingStateProps) {
  return <p aria-live="polite">{message}</p>;
}
