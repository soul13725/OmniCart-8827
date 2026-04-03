"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

import { useAuthStore } from "@/store/auth-store";

export function useAuthGuard(options?: { adminOnly?: boolean }) {
  const router = useRouter();
  const { user, isHydrated } = useAuthStore();
  const hasRoleAccess = !options?.adminOnly || Boolean(user && ["admin", "staff"].includes(user.role));

  useEffect(() => {
    if (!isHydrated) return;
    if (!user) {
      router.replace("/login");
      return;
    }
    if (options?.adminOnly && !["admin", "staff"].includes(user.role)) {
      router.replace("/");
    }
  }, [isHydrated, options?.adminOnly, router, user]);

  return { user, isHydrated, isAuthorized: Boolean(user) && hasRoleAccess };
}
