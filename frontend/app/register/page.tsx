"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import FormField from "@/components/FormField";
import { useRegister } from "@/hooks/useAuth";
import { applyServerErrors } from "@/lib/errors";
import { registerSchema, type RegisterInput } from "@/lib/schemas";

export default function LoginPage() {
  const router = useRouter();
  const registerUser = useRegister();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<RegisterInput>({ resolver: zodResolver(registerSchema) });

  const onSubmit = async (values: RegisterInput) => {
    try {
      await registerUser.mutateAsync(values);
      router.push("/");
    } catch (error) {
      applyServerErrors(error, setError);
    }
  };

  return (
    <main className="mx-auto max-w-md p-6">
      <h1 className="mb-4 text-2xl font-bold">Create account</h1>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
        <FormField
          label="Name"
          autoComplete="name"
          registration={register("name")}
          error={errors.name?.message}
        />

        <FormField
          label="Email"
          type="email"
          autoComplete="email"
          registration={register("email")}
          error={errors.email?.message}
        />

        <FormField
          label="Password"
          type="password"
          autoComplete="new-password"
          registration={register("password")}
          error={errors.password?.message}
        />

        <FormField
          label="Confirm password"
          type="password"
          autoComplete="new-password"
          registration={register("password_confirmation")}
          error={errors.password_confirmation?.message}
        />

        {errors.root?.server && (
          <p className="text-sm text-red-600">{errors.root.server.message}</p>
        )}

        <button
          disabled={isSubmitting}
          className="w-full rounded bg-black py-2 text-white disabled:opacity-50"
        >
          {isSubmitting ? "Creating account..." : "Register"}
        </button>
      </form>

      <p className="mt-4 text-sm">
        Already have an account?
        <Link href="/login" className="underline">
          Log in
        </Link>
      </p>
    </main>
  );
}
