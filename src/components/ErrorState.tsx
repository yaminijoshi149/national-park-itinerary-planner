type ErrorStateProps = {
  message?: string;
};

export function ErrorState({
  message = "We could not create a trip plan yet. Please try again.",
}: ErrorStateProps) {
  return <p role="alert">{message}</p>;
}
