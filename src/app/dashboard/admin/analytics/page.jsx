
"use client";

import useSWR from "swr";
import { fetcher } from "@/lib/api";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { RefreshCw } from "lucide-react";

const COLORS = ["#396CF0", "#16A34A", "#F59E0B", "#EF4444"];

export default function AnalyticsPage() {
  const { data, error, isLoading, mutate } = useSWR(
    "/admin/dashboard-stats",
    fetcher,
    {
      refreshInterval: 30000,
    }
  );

  if (isLoading) {
    return (
      <div className="space-y-6 p-6">
        <div className="h-12 w-64 animate-pulse rounded bg-slate-200" />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4].map((item) => (
            <div
              key={item}
              className="h-28 animate-pulse rounded-xl bg-slate-200"
            />
          ))}
        </div>

        <div className="h-80 animate-pulse rounded-xl bg-slate-200" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-8 text-center">
        <p className="text-red-600">
          Failed to load analytics.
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

  const stats = data || {};

  const platformData = [
    {
      name: "Doctors",
      value: stats.totalDoctors || 0,
    },
    {
      name: "Patients",
      value: stats.totalPatients || 0,
    },
    {
      name: "Appointments",
      value: stats.totalAppointments || 0,
    },
  ];

  const appointmentData = [
    {
      name: "Pending",
      value: stats.pendingAppointments || 0,
    },
    {
      name: "Confirmed",
      value: stats.confirmedAppointments || 0,
    },
    {
      name: "Completed",
      value: stats.completedAppointments || 0,
    },
    {
      name: "Cancelled",
      value: stats.cancelledAppointments || 0,
    },
  ];

  const cards = [
    {
      title: "Total Doctors",
      value: stats.totalDoctors || 0,
    },
    {
      title: "Total Patients",
      value: stats.totalPatients || 0,
    },
    {
      title: "Total Appointments",
      value: stats.totalAppointments || 0,
    },
    {
      title: "Paid Appointments",
      value: stats.paidAppointments || 0,
    },
  ];

  return (
    <div className="space-y-8 p-4 sm:p-6">

      {/* Header */}
      <div>
        <p className="text-sm font-semibold uppercase tracking-wider text-[#396CF0]">
          Admin Portal
        </p>

        <h1 className="mt-2 text-3xl font-bold text-[#161C2D]">
          Analytics Dashboard
        </h1>

        <p className="mt-2 text-sm text-slate-500">
          Overview of Online Clinic platform performance.
        </p>
      </div>

      {/* Stats Cards */}
      <section className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => (
          <div
            key={card.title}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <p className="text-sm font-medium text-slate-500">
              {card.title}
            </p>

            <p className="mt-3 text-3xl font-bold text-[#161C2D]">
              {card.value}
            </p>
          </div>
        ))}
      </section>

      {/* Revenue */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-sm font-medium text-slate-500">
          Total Revenue
        </p>

        <h2 className="mt-2 text-3xl font-bold text-emerald-600">
          ৳{Number(stats.totalRevenue || 0).toLocaleString("en-BD")}
        </h2>

        <p className="mt-2 text-xs text-slate-400">
          Revenue from paid appointments.
        </p>
      </section>

      {/* Charts */}
      <section className="grid gap-8 lg:grid-cols-2">

        {/* Platform Bar Chart */}
        <div className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="mb-5 text-lg font-bold text-[#161C2D]">
            Platform Overview
          </h2>

          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={platformData}>
              <XAxis dataKey="name" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Bar
                dataKey="value"
                fill="#396CF0"
                radius={[6, 6, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Appointment Pie Chart */}
        <div className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="mb-5 text-lg font-bold text-[#161C2D]">
            Appointment Distribution
          </h2>

          {appointmentData.every((item) => item.value === 0) ? (
            <div className="flex h-[300px] items-center justify-center text-sm text-slate-400">
              No appointment data available.
            </div>
          ) : (
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={appointmentData}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={100}
                  label
                >
                  {appointmentData.map((entry, index) => (
                    <Cell
                      key={entry.name}
                      fill={COLORS[index]}
                    />
                  ))}
                </Pie>

                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>
      </section>

      {/* Appointment Status Bar Chart */}
      <section className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="mb-5 text-lg font-bold text-[#161C2D]">
          Appointment Status Overview
        </h2>

        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={appointmentData}>
            <XAxis dataKey="name" />
            <YAxis allowDecimals={false} />
            <Tooltip />

            <Bar
              dataKey="value"
              fill="#16A34A"
              radius={[6, 6, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </section>

      <p className="text-right text-xs text-slate-400">
        Analytics automatically refresh every 30 seconds.
      </p>
    </div>
  );
}
