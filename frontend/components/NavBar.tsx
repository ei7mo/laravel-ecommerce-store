"use client";

import Link from "next/link";
import { useLogout, useUser } from "@/hooks/useAuth";

export default function Navbar() {
  const { data: user, isLoading } = useUser();
  const logout = useLogout();

  return (
    <nav className="border-b">
      <div className="mx-auto flex max-w-6xl items-center justify-between p-4">
        <Link href="/" className="font-bold">
          Shop
        </Link>

        <div className="flex items-center gap-4 text-sm">
          <Link href="/products">Products</Link>

          {isLoading ? null : user ? (
            <>
              <Link href="/account">{user.name}</Link>
              <button onClick={() => logout.mutate()}>Log out</button>
            </>
          ) : (
            <>
              <Link href="/login">Log in</Link>
              <Link href="/register">Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
