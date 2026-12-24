
"use client";

import useSWR from "swr";
import { fetcher } from "@/lib/api";
import ProtectedRoute from "@/components/ProtectedRoute";
import Loading from "@/components/Loading";
import {
  UserRound,
  Mail,
  ShieldCheck,
} from "lucide-react";

export default function PatientProfile() {
  const { data, error, isLoading, mutate } = useSWR(
    "/auth/me",
    fetcher
  );

  const user = data?.user;

  if (isLoading) {
    return (
      <ProtectedRoute allowedRoles={["patient"]}>
        <Loading />
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute allowedRoles={["patient"]}>
      <div className="min-h-screen bg-[#F8FAFC] px-4 py-8 sm:px-6">
        <div className="mx-auto max-w-4xl">
          <div className="mb-8">
            <p className="text-sm font-semibold uppercase tracking-wider text-[#396CF0]">
              Patient Portal
            </p>

            <h1 className="mt-2 text-3xl font-bold text-[#161C2D]">
              My Profile
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              View your account information.
            </p>
          </div>

          {error ? (
            <div className="rounded-2xl border border-red-100 bg-white p-8 text-center">
              <p className="font-semibold text-red-600">
                Failed to load profile.
              </p>

              <button
                onClick={() => mutate()}
                className="mt-4 rounded-lg bg-[#396CF0] px-5 py-2 text-sm font-semibold text-white"
              >
                Try Again
              </button>
            </div>
          ) : !user ? (
            <div className="rounded-2xl border bg-white p-8 text-center">
              <p className="font-semibold text-slate-700">
                Profile not found. Please login again.
              </p>
            </div>
          ) : (
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex flex-col items-center gap-5 sm:flex-row">
                <div className="flex h-24 w-24 items-center justify-center rounded-full bg-blue-50 text-[#396CF0]">
                  <UserRound size={45} />
                </div>

                <div className="text-center sm:text-left">
                  <h2 className="text-2xl font-bold text-[#161C2D]">
                    {user.name || "Patient"}
                  </h2>

                  <p className="mt-1 text-slate-500">
                    {user.email}
                  </p>

                  <span className="mt-3 inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold capitalize text-emerald-700">
                    <ShieldCheck size={14} />
                    {user.status || "Active"}
                  </span>
                </div>
              </div>

              <div className="mt-7 border-t border-slate-100 pt-6">
                <h3 className="mb-5 text-lg font-bold text-[#161C2D]">
                  Account Information
                </h3>

                <div className="grid gap-6 sm:grid-cols-2">
                  <InfoItem
                    icon={<UserRound size={19} />}
                    label="Full Name"
                    value={user.name}
                  />

                  <InfoItem
                    icon={<Mail size={19} />}
                    label="Email Address"
                    value={user.email}
                  />

                  <InfoItem
                    icon={<ShieldCheck size={19} />}
                    label="Account Role"
                    value={user.role}
                  />
                </div>
              </div>
            </section>
          )}
        </div>
      </div>
    </ProtectedRoute>
  );
}

function InfoItem({ icon, label, value }) {
  return (
    <div className="flex items-start gap-3">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#396CF0]">
        {icon}
      </div>

      <div>
        <p className="text-sm text-slate-500">{label}</p>
        <p className="mt-1 break-words font-semibold capitalize text-[#161C2D]">
          {value || "Not available"}
        </p>
      </div>
    </div>
  );
}
