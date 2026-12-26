import { isAxiosError } from "axios";
import type { FieldValues, Path, UseFormSetError } from "react-hook-form";

export function applyServerErrors<T extends FieldValues>(
  error: unknown,
  setError: UseFormSetError<T>,
) {
  if (isAxiosError(error) && error.response?.status === 422) {
    const errors = error.response.data.errors as Record<string, string[]>;
    Object.entries(errors).forEach(([field, messages]) => {
      setError(field as Path<T>, { type: "server", message: messages[0] });
    });
    return;
  }

  const message =
    isAxiosError(error) && error.response?.status === 429
      ? "Too many attempts. Please wait a minute and try again."
      : "Something went wrong. Please try again.";

  setError("root.server", { type: "server", message });
}
