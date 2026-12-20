import { useQuery, keepPreviousData } from "@tanstack/react-query";
import api from "@/lib/api";
import type { Category, Paginated, Product } from "@/types";

type Filters = { search?: string; category?: string; page?: number };

export function useProducts(filters: Filters) {
  return useQuery({
    queryKey: ["products", filters],
    queryFn: async () =>
      (
        await api.get<Paginated<Product>>("/api/v1/products", {
          params: filters,
        })
      ).data,
    placeholderData: keepPreviousData,
  });
}

export function useProduct(slug: string) {
  return useQuery({
    queryKey: ["product", slug],
    queryFn: async () =>
      (await api.get<{ data: Product }>(`/api/v1/products/${slug}`)).data.data,
  });
}

export function useCategories() {
  return useQuery({
    queryKey: ["categories"],
    queryFn: async () =>
      (await api.get<{ data: Category }>("/api/v1/categories")).data.data,
  });
}
