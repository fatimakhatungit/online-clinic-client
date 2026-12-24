
"use client";

import useSWR from "swr";
import { Mail, Shield, User } from "lucide-react";
import { fetcher } from "@/lib/api";
import ProtectedRoute from "@/components/ProtectedRoute";

export default function AdminProfile() {
  const { data, error, isLoading, mutate } = useSWR(
    "/auth/me",
    fetcher
  );

  const user = data?.user || null;

  if (isLoading) {
    return (
      <ProtectedRoute allowedRoles={["admin"]}>
        <div className="rounded-2xl border bg-white p-8">
          Loading profile...
        </div>
      </ProtectedRoute>
    );
  }

  if (error || !user) {
    return (
      <ProtectedRoute allowedRoles={["admin"]}>
        <div className="rounded-2xl border bg-white p-8 text-center">
          <h2 className="text-xl font-bold text-red-500">
            Profile Not Found
          </h2>

          <p className="mt-2 text-slate-500">
            Unable to load your profile.
          </p>

          <button
            onClick={() => mutate()}
            className="mt-5 rounded-lg bg-blue-600 px-5 py-2 text-white"
          >
            Try Again
          </button>
        </div>
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute allowedRoles={["admin"]}>
      <div className="space-y-6 p-4 sm:p-6">
        <div className="rounded-2xl bg-[#132573] p-6 text-white sm:p-8">
          <h1 className="text-2xl font-bold sm:text-3xl">
            Admin Profile
          </h1>

          <p className="mt-2 text-sm text-white/80">
            View your administrator account information.
          </p>
        </div>

        <div className="rounded-2xl border bg-white p-6 shadow-sm sm:p-8">
          <div className="mb-8 flex flex-col items-center gap-5 sm:flex-row">
            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-[#132573]/10">
              <User size={42} className="text-[#132573]" />
            </div>

            <div className="text-center sm:text-left">
              <h2 className="text-2xl font-bold text-slate-800">
                {user.name || "Administrator"}
              </h2>

              <p className="mt-1 text-slate-500">
                System Administrator
              </p>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <InfoCard
              icon={<User size={18} />}
              label="Full Name"
              value={user.name}
            />

            <InfoCard
              icon={<Mail size={18} />}
              label="Email"
              value={user.email}
            />

            <InfoCard
              icon={<Shield size={18} />}
              label="Role"
              value={user.role}
            />

            <div className="rounded-2xl border p-5">
              <div className="mb-2 flex items-center gap-2">
                <Shield size={18} />
                <span className="font-semibold text-slate-700">
                  Account Status
                </span>
              </div>

              <span
                className={`inline-block rounded-full px-3 py-1 text-sm font-medium ${
                  user.status === "active"
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-700"
                }`}
              >
                {user.status || "Unknown"}
              </span>
            </div>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}

function InfoCard({ icon, label, value }) {
  return (
    <div className="rounded-2xl border p-5">
      <div className="mb-2 flex items-center gap-2 text-slate-700">
        {icon}
        <span className="font-semibold">{label}</span>
      </div>

      <p className="break-all text-slate-600">
        {value || "N/A"}
      </p>
    </div>
  );
}
