
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function ProtectedRoute({
  children,
  allowedRoles = [],
}) {
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [authorized, setAuthorized] = useState(false);
  const [error, setError] = useState("");

  // Stable dependency even when allowedRoles is passed inline.
  const roleKey = allowedRoles.join("|");

  useEffect(() => {
    let active = true;

    const checkAuth = async () => {
      try {
        const BASE_URL = process.env.NEXT_PUBLIC_API_URL;

        if (!BASE_URL) {
          throw new Error("API URL is not configured");
        }

        const res = await fetch(`${BASE_URL}/auth/me`, {
          method: "GET",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
        });

        if (res.status === 401 || res.status === 403) {
          router.replace("/login");
          return;
        }

        if (!res.ok) {
          throw new Error("Unable to verify your account");
        }

        const data = await res.json();
        const user = data.user;

        if (!user) {
          router.replace("/login");
          return;
        }

        const userRole = user.role?.toLowerCase();
        const permittedRoles = roleKey
          .split("|")
          .filter(Boolean)
          .map((role) => role.toLowerCase());

        if (
          permittedRoles.length > 0 &&
          !permittedRoles.includes(userRole)
        ) {
          router.replace("/");
          return;
        }

        if (active) {
          setAuthorized(true);
        }
      } catch (err) {
        console.error("Authentication error:", err);

        if (active) {
          setError(err.message || "Authentication failed");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    checkAuth();

    return () => {
      active = false;
    };
  }, [router, roleKey]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="font-medium text-slate-600">
          Verifying your account...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 px-4">
        <p className="text-center text-red-600">{error}</p>

        <button
          onClick={() => window.location.reload()}
          className="rounded-lg bg-blue-600 px-5 py-2.5 font-semibold text-white"
        >
          Try Again
        </button>
      </div>
    );
  }

  if (!authorized) return null;

  return children;
}
