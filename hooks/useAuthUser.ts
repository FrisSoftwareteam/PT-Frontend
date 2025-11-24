"use client";

import { useCallback, useEffect, useState } from "react";
import type { AdminUser } from "@/lib/services/baseApi";

type MeResponse = {
  success?: boolean;
  user?: AdminUser;
  roles?: string[];
  permissions?: string[];
  message?: string;
};

export function useAuthUser() {
  const [user, setUser] = useState<AdminUser | null>(null);
  const [roles, setRoles] = useState<string[]>([]);
  const [permissions, setPermissions] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [refreshIndex, setRefreshIndex] = useState(0);

  const refresh = useCallback(() => {
    setRefreshIndex((index) => index + 1);
  }, []);

  useEffect(() => {
    let cancelled = false;
    const controller = new AbortController();

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch("/api/me", {
          cache: "no-store",
          signal: controller.signal,
        });
        const data = (await res.json().catch(() => ({}))) as MeResponse;

        if (cancelled) return;

        if (!res.ok || !data.user) {
          setUser(null);
          setRoles([]);
          setPermissions([]);
          setError(data?.message || (res.status === 401 ? "Unauthenticated" : "Failed to load user profile"));
          return;
        }

        setUser(data.user);
        setRoles(Array.isArray(data.roles) ? data.roles : []);
        setPermissions(Array.isArray(data.permissions) ? data.permissions : []);
        setError(null);
      } catch (err) {
        if (cancelled || (err instanceof DOMException && err.name === "AbortError")) return;
        setUser(null);
        setRoles([]);
        setPermissions([]);
        setError(err instanceof Error ? err.message : "Unable to load user profile");
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    load();

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [refreshIndex]);

  return { user, roles, permissions, loading, error, refresh };
}
