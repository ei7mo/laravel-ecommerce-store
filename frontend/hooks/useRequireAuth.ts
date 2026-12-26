"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useUser } from "./useAuth";

export function useRequireAuth() {
  const router = useRouter();
  const { data: user, isLoading } = useUser();

  useEffect(() => {
    if (!isLoading && !user) router.replace("/login");
  }, [isLoading, user, router]);

  return { user, isLoading };
}
