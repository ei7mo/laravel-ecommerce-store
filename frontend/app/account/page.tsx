"use client";

import { useRequireAuth } from "@/hooks/useRequireAuth";

export default function AccountPage() {
  const { user, isLoading } = useRequireAuth();

  if (isLoading || !user) return <p className="p-6">Loading...</p>;

  return (
    <main className="mx-auto max-w-md p-6">
      <h1 className="mb-4 text-2xl font-bold">My Account</h1>
      <p>{user.name}</p>
      <p>{user.email}</p>
      <p className="text-sm text-gray-500">Role: {user.role}</p>
    </main>
  );
}
