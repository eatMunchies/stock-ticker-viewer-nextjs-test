import { Button } from "./Button";
import { Card } from "./Card";

type ErrorStateProps = {
  title?: string;
  message: string;
  onRetry?: () => void;
};

export function ErrorState({ title = "Something went wrong", message, onRetry }: ErrorStateProps) {
  return (
    <Card role="alert" className="flex flex-col items-center gap-3 py-10 text-center">
      <p className="font-display text-xl font-semibold">{title}</p>
      <p className="max-w-prose text-sm text-muted">{message}</p>
      {onRetry && <Button onClick={onRetry}>Try again</Button>}
    </Card>
  );
}