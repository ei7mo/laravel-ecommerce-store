import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { isAxiosError } from "axios";
import api from "@/lib/api";
import type { LoginInput, RegisterInput } from "@/lib/schemas";
import type { User } from "@/types";

export function useUser() {
  return useQuery({
    queryKey: ["user"],
    queryFn: async () => {
      try {
        return (await api.get<{ data: User }>("/api/user")).data.data;
      } catch (error) {
        if (isAxiosError(error) && error.response?.status === 401) return null;
        throw error;
      }
    },
    retry: false,
    staleTime: 5 * 60 * 1000,
  });
}

export function useLogin() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (input: LoginInput) => {
      await api.get("/sanctum/csrf-cookie");
      return (await api.post<{ data: User }>("/login", input)).data.data;
    },
    onSuccess: (user) => queryClient.setQueryData(["user"], user),
  });
}

export function useRegister() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (input: RegisterInput) => {
      await api.get("/sanctum/csrf-cookie");
      return (await api.post<{ data: User }>("/register", input)).data.data;
    },
    onSuccess: (user) => queryClient.setQueryData(["user"], user),
  });
}

export function useLogout() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      await api.post("/logout");
    },
    onSuccess: () => queryClient.setQueryData(["user"], null),
  });
}
