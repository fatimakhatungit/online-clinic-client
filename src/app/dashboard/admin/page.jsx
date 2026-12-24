
"use client";

import useSWR from "swr";
import { fetcher } from "@/lib/api";
import {
  Users,
  UserCheck,
  Calendar,
  Wallet,
  CheckCircle2,
  Clock,
  XCircle,
  ShieldCheck,
  RefreshCw,
} from "lucide-react";

export default function AnalyticsPage() {
  const { data, isLoading, error, mutate } = useSWR(
    "/admin/dashboard-stats",
    fetcher,
    {
      refreshInterval: 30000,
    }
  );

  const stats = [
    {
      title: "Total Patients",
      value: data?.totalPatients ?? 0,
      icon: Users,
      style: "bg-blue-50 text-blue-600",
    },
    {
      title: "Total Doctors",
      value: data?.totalDoctors ?? 0,
      icon: UserCheck,
      style: "bg-emerald-50 text-emerald-600",
    },
    {
      title: "Total Appointments",
      value: data?.totalAppointments ?? 0,
      icon: Calendar,
      style: "bg-amber-50 text-amber-600",
    },
    {
      title: "Total Revenue",
      value: `৳${Number(data?.totalRevenue ?? 0).toLocaleString("en-BD")}`,
      icon: Wallet,
      style: "bg-indigo-50 text-indigo-600",
    },
  ];

  const appointmentStats = [
    {
      label: "Pending",
      value: data?.pendingAppointments ?? 0,
      icon: Clock,
      color: "text-amber-600",
    },
    {
      label: "Confirmed",
      value: data?.confirmedAppointments ?? 0,
      icon: CheckCircle2,
      color: "text-blue-600",
    },
    {
      label: "Completed",
      value: data?.completedAppointments ?? 0,
      icon: CheckCircle2,
      color: "text-emerald-600",
    },
    {
      label: "Cancelled",
      value: data?.cancelledAppointments ?? 0,
      icon: XCircle,
      color: "text-red-600",
    },
  ];

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="h-44 animate-pulse rounded-2xl bg-slate-200" />

        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {[1, 2, 3, 4].map((item) => (
            <div
              key={item}
              className="h-32 animate-pulse rounded-2xl bg-slate-200"
            />
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-2xl border border-red-100 bg-white p-8 text-center">
        <p className="font-semibold text-red-600">
          Failed to load dashboard analytics.
        </p>

        <button
          onClick={() => mutate()}
          className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[#396CF0] px-5 py-2.5 text-sm font-semibold text-white"
        >
          <RefreshCw size={16} />
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-8">

      {/* Header */}
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#161C2D] via-[#1E2B4F] to-[#396CF0] p-8 text-white shadow-sm">
        <div className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-white/10 blur-3xl" />

        <div className="relative z-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <span className="rounded-full bg-white/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider">
              Admin Portal
            </span>

            <h1 className="mt-4 text-3xl font-bold sm:text-4xl">
              Analytics & Overview
            </h1>

            <p className="mt-3 max-w-2xl text-sm leading-7 text-white/80">
              Monitor patients, doctors, appointments and payment
              performance across your healthcare platform.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 self-start rounded-xl bg-white/10 px-4 py-3 text-xs font-semibold backdrop-blur-sm">
            <ShieldCheck size={18} />
            Admin Dashboard
          </div>
        </div>
      </section>

      {/* Main Statistics */}
      <section className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md"
            >
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-medium text-slate-500">
                    {item.title}
                  </p>

                  <h2 className="mt-3 text-3xl font-bold text-[#161C2D]">
                    {item.value}
                  </h2>
                </div>

                <div
                  className={`flex h-14 w-14 items-center justify-center rounded-xl ${item.style}`}
                >
                  <Icon size={25} />
                </div>
              </div>
            </div>
          );
        })}
      </section>

      {/* Appointment Statistics */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="mb-6 text-xl font-bold text-[#161C2D]">
          Appointment Overview
        </h2>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {appointmentStats.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.label}
                className="rounded-xl bg-[#F8FAFC] p-5"
              >
                <div className="flex items-center gap-3">
                  <Icon size={21} className={item.color} />

                  <span className="text-sm font-medium text-slate-500">
                    {item.label}
                  </span>
                </div>

                <p className="mt-3 text-2xl font-bold text-[#161C2D]">
                  {item.value}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Payment Overview */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="mb-5 text-xl font-bold text-[#161C2D]">
          Payment Overview
        </h2>

        <div className="grid gap-5 sm:grid-cols-2">
          <div className="rounded-xl bg-emerald-50 p-5">
            <p className="text-sm font-medium text-emerald-700">
              Paid Appointments
            </p>

            <p className="mt-2 text-3xl font-bold text-emerald-800">
              {data?.paidAppointments ?? 0}
            </p>
          </div>

          <div className="rounded-xl bg-blue-50 p-5">
            <p className="text-sm font-medium text-blue-700">
              Total Revenue
            </p>

            <p className="mt-2 text-3xl font-bold text-blue-800">
              ৳{Number(data?.totalRevenue ?? 0).toLocaleString("en-BD")}
            </p>
          </div>
        </div>
      </section>

      <p className="text-right text-xs text-slate-400">
        Dashboard data refreshes every 30 seconds.
      </p>
    </div>
  );
}
