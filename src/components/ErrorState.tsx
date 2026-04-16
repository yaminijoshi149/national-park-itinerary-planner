type ErrorStateProps = {
  message?: string;
};

export function ErrorState({
  message = "We could not create a trip plan yet. Please try again.",
}: ErrorStateProps) {
  return (
    <div role="alert" className="rounded-lg border border-red-200 bg-red-50 p-5 text-red-950">
      <p className="font-medium">{message}</p>
    </div>
  );
}
