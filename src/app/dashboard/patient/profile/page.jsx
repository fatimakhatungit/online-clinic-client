
"use client";

import useSWR from "swr";
import { fetcher } from "@/lib/api";
import { Button, Chip } from "@heroui/react";
import Link from "next/link";

export default function ProfilePage() {
  const {
    data,
    error,
    isLoading,
    mutate,
  } = useSWR("/auth/me", fetcher);

  const user = data?.user || data?.data?.user || null;

  if (isLoading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <p className="text-slate-500">Loading profile...</p>
      </div>
    );
  }

  if (error || !user) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16 text-center">
        <h2 className="text-2xl font-bold text-slate-800">
          Unable to load profile
        </h2>

        <p className="mt-3 text-slate-500">
          {error?.message || "User profile not found."}
        </p>

        <Button
          className="mt-5 bg-[#396CF0] text-white"
          onPress={() => mutate()}
        >
          Try Again
        </Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="mb-8">
          <p className="text-sm font-semibold text-[#396CF0]">
            PATIENT DASHBOARD
          </p>

          <h1 className="mt-2 text-3xl font-bold text-[#161C2D]">
            My Profile
          </h1>

          <p className="mt-2 text-slate-500">
            View your personal account information.
          </p>
        </div>

        {/* Profile Card */}
        <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm sm:p-8">

          {/* Profile Header */}
          <div className="mb-8 flex flex-col items-center gap-4 border-b border-slate-100 pb-8 sm:flex-row">

            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-blue-50 text-3xl font-bold text-[#396CF0]">
              {user.name?.charAt(0)?.toUpperCase() || "U"}
            </div>

            <div className="text-center sm:text-left">
              <h2 className="text-2xl font-bold text-[#161C2D]">
                {user.name || "User"}
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                {user.email}
              </p>

              <div className="mt-2 flex flex-wrap justify-center gap-2 sm:justify-start">
                <Chip color="success" size="sm" variant="flat">
                  {user.status || "Active"}
                </Chip>

                <Chip color="primary" size="sm" variant="flat">
                  {user.role || "Patient"}
                </Chip>
              </div>
            </div>

          </div>

          {/* Information */}
          <div>
            <h3 className="mb-5 text-lg font-bold text-[#161C2D]">
              Personal Information
            </h3>

            <div className="grid gap-5 sm:grid-cols-2">

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-600">
                  Full Name
                </label>

                <input
                  type="text"
                  value={user.name || ""}
                  readOnly
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-slate-700 outline-none"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-600">
                  Email Address
                </label>

                <input
                  type="email"
                  value={user.email || ""}
                  readOnly
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-slate-700 outline-none"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-600">
                  Phone Number
                </label>

                <input
                  type="text"
                  value={user.phone || ""}
                  placeholder="Phone number not added"
                  readOnly
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-slate-700 outline-none"
                />

                <p className="mt-1 text-xs text-slate-400">
                  Phone number is not currently supported by the backend.
                </p>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-600">
                  Account Role
                </label>

                <input
                  type="text"
                  value={user.role || "patient"}
                  readOnly
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 capitalize text-slate-700 outline-none"
                />
              </div>

            </div>
          </div>

          {/* Account Information */}
          <div className="mt-8 border-t border-slate-100 pt-6">
            <h3 className="mb-4 text-lg font-bold text-[#161C2D]">
              Account Information
            </h3>

            <div>
              <p className="text-sm text-slate-500">
                Account Created
              </p>

              <p className="mt-1 font-semibold text-slate-800">
                {user.createdAt
                  ? new Date(user.createdAt).toLocaleDateString("en-BD", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })
                  : "Not available"}
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button
              variant="bordered"
              className="border-slate-200"
              onPress={() => mutate()}
            >
              Refresh Profile
            </Button>

            <Link href="/dashboard">
              <Button className="bg-[#396CF0] text-white">
                Back to Dashboard
              </Button>
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}
