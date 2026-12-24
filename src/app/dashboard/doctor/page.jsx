
"use client";

import useSWR from "swr";
import { fetcher } from "@/lib/api";
import {
  CalendarDays,
  Clock,
  CheckCircle,
  UserRound,
  ClipboardList,
} from "lucide-react";

export default function DoctorDashboard() {
  const {
    data: userData,
    isLoading: userLoading,
  } = useSWR("/auth/me", fetcher);

  const {
    data: appointmentsData,
    isLoading: appointmentsLoading,
    error,
  } = useSWR(
    "/appointments/doctor-appointments?page=1&limit=50",
    fetcher
  );

  const user = userData?.user || userData?.data?.user || {};

  const appointments = Array.isArray(appointmentsData)
    ? appointmentsData
    : Array.isArray(appointmentsData?.appointments)
    ? appointmentsData.appointments
    : [];

  const stats = {
    total: appointments.length,
    pending: appointments.filter(
      (a) => a.status === "pending"
    ).length,
    confirmed: appointments.filter(
      (a) => a.status === "confirmed"
    ).length,
    completed: appointments.filter(
      (a) => a.status === "completed"
    ).length,
  };

  const loading = userLoading || appointmentsLoading;

  return (
    <div className="space-y-8">

      {/* Welcome Banner */}
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#161C2D] via-[#1E2B4F] to-[#396CF0] p-8 text-white shadow-lg">
        <div className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-white/10 blur-3xl" />

        <div className="relative z-10">
          <span className="inline-block rounded-full bg-white/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider">
            Doctor Portal
          </span>

          <h1 className="mt-3 text-3xl font-bold sm:text-4xl">
            Welcome, {user.name || "Doctor"}!
          </h1>

          <p className="mt-1 text-sm text-white/80">
            {user.email || ""}
          </p>

          <p className="mt-3 max-w-xl text-sm leading-7 text-white/85 sm:text-base">
            Manage your appointments, monitor patient bookings,
            and keep track of your daily schedule.
          </p>
        </div>
      </section>

      {/* Statistics */}
      <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">

        <StatCard
          icon={<CalendarDays />}
          label="Total Appointments"
          value={stats.total}
        />

        <StatCard
          icon={<Clock />}
          label="Pending"
          value={stats.pending}
        />

        <StatCard
          icon={<CalendarDays />}
          label="Confirmed"
          value={stats.confirmed}
        />

        <StatCard
          icon={<CheckCircle />}
          label="Completed"
          value={stats.completed}
        />

      </section>

      {/* Recent Appointments */}
      <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">

        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-[#161C2D]">
              Recent Appointments
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Your latest patient appointments.
            </p>
          </div>

          <ClipboardList className="text-[#396CF0]" size={24} />
        </div>

        {loading ? (
          <p className="py-8 text-center text-sm text-slate-500">
            Loading appointments...
          </p>
        ) : error ? (
          <p className="py-8 text-center text-sm text-red-500">
            Failed to load appointments. Please try again.
          </p>
        ) : appointments.length === 0 ? (
          <div className="py-12 text-center">
            <CalendarDays
              size={40}
              className="mx-auto text-slate-300"
            />

            <h3 className="mt-4 font-semibold text-[#161C2D]">
              No Appointments Yet
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              Patient bookings will appear here.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {appointments.slice(0, 5).map((appointment) => (
              <AppointmentItem
                key={appointment._id}
                appointment={appointment}
              />
            ))}
          </div>
        )}

      </section>

    </div>
  );
}

function StatCard({ icon, label, value }) {
  return (
    <div className="flex items-center gap-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition hover:shadow-md">

      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#396CF0]/10 text-[#396CF0]">
        {icon}
      </div>

      <div>
        <h3 className="text-2xl font-bold text-[#161C2D]">
          {value}
        </h3>

        <p className="text-sm text-slate-500">
          {label}
        </p>
      </div>

    </div>
  );
}

function AppointmentItem({ appointment }) {
  const statusColors = {
    pending: "bg-amber-100 text-amber-800",
    confirmed: "bg-blue-100 text-blue-700",
    completed: "bg-emerald-100 text-emerald-700",
    cancelled: "bg-red-100 text-red-700",
  };

  return (
    <div className="flex flex-col justify-between gap-3 rounded-xl border border-slate-200/70 bg-[#F8F9FC] px-4 py-4 sm:flex-row sm:items-center">

      <div className="flex items-start gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-50 text-[#396CF0]">
          <UserRound size={20} />
        </div>

        <div>
          <p className="font-semibold text-[#161C2D]">
            {appointment.patientEmail || "Patient"}
          </p>

          <p className="mt-1 text-sm text-slate-500">
            {appointment.appointmentDate
              ? new Date(
                  `${appointment.appointmentDate}T00:00:00`
                ).toLocaleDateString()
              : "Date not available"}
            {" • "}
            {appointment.appointmentTime || "Time not available"}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3 sm:flex-col sm:items-end">
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${
            statusColors[appointment.status] ||
            "bg-slate-100 text-slate-600"
          }`}
        >
          {appointment.status}
        </span>

        <span className="text-sm font-semibold text-[#161C2D]">
          ৳{appointment.fee}
        </span>
      </div>

    </div>
  );
}
