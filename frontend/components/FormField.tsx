import type { UseFormRegisterReturn } from "react-hook-form";

type Props = {
  label: string;
  type?: string;
  autoComplete?: string;
  error?: string;
  registration: UseFormRegisterReturn;
};

export default function FormField({
  label,
  type = "text",
  autoComplete,
  error,
  registration,
}: Props) {
  return (
    <div>
      <label className="mb-1 block text-sm font-medium">{label}</label>
      <input
        type={type}
        autoComplete={autoComplete}
        className="w-full rounded border p-2"
        {...registration}
      />
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  );
}
