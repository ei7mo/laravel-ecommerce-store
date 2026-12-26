export type Category = { id: number; name: string; slug: string };

export type Product = {
  id: number;
  name: string;
  slug: string;
  description: string;
  price: number;
  stock: number;
  image: string | null;
  category?: Category;
};

export type Paginated<T> = {
  data: T[];
  meta: { current_page: number; last_page: number; total: number };
};

export type User = {
  id: number;
  name: string;
  email: string;
  role: "customer" | "admin";
};
