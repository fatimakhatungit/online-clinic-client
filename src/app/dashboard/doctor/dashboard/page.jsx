
"use client";

import Link from "next/link";
import useSWR from "swr";
import { fetcher } from "@/lib/api";
import ProtectedRoute from "@/components/ProtectedRoute";
import Loading from "@/components/Loading";
import {
  CalendarDays,
  Users,
  Clock,
  CheckCircle,
  ClipboardList,
  Settings,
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
    mutate,
  } = useSWR(
    "/appointments/doctor-appointments?page=1&limit=50",
    fetcher
  );

  const {
    data: doctorData,
  } = useSWR("/doctors/profile", fetcher);

  const user = userData?.user || userData?.data?.user || {};

  const doctor =
    doctorData?.doctor ||
    doctorData?.data ||
    null;

  const appointments = Array.isArray(appointmentsData?.appointments)
    ? appointmentsData.appointments
    : [];

  // Today's date in Bangladesh timezone
  const today = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Dhaka",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());

  const todayAppointments = appointments.filter(
    (appointment) => appointment.appointmentDate === today
  );

  const uniquePatients = new Set(
    appointments.map((appointment) => appointment.patientEmail)
  );

  const stats = [
    {
      label: "Total Patients",
      value: uniquePatients.size,
      icon: <Users size={22} />,
      color: "text-blue-600 bg-blue-50",
    },
    {
      label: "Today's Appointments",
      value: todayAppointments.length,
      icon: <CalendarDays size={22} />,
      color: "text-emerald-600 bg-emerald-50",
    },
    {
      label: "Total Appointments",
      value: appointments.length,
      icon: <ClipboardList size={22} />,
      color: "text-amber-600 bg-amber-50",
    },
    {
      label: "Pending Appointments",
      value: appointments.filter((a) => a.status === "pending").length,
      icon: <Clock size={22} />,
      color: "text-orange-600 bg-orange-50",
    },
  ];

  const loading = userLoading || appointmentsLoading;

  if (loading) {
    return (
      <ProtectedRoute allowedRoles={["doctor"]}>
        <Loading />
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute allowedRoles={["doctor"]}>
      <div className="min-h-screen bg-[#F8FAFC] py-8">
        <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6">

          {/* Welcome Section */}
          <section className="flex flex-col justify-between gap-5 rounded-2xl bg-gradient-to-r from-[#161C2D] to-[#396CF0] p-7 text-white shadow-lg md:flex-row md:items-center">

            <div>
              <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider">
                Doctor Portal
              </span>

              <h1 className="mt-4 text-3xl font-bold">
                Welcome, Dr. {user.name || "Doctor"}!
              </h1>

              <p className="mt-2 text-sm text-white/80">
                {user.email || ""}
              </p>

              {doctor?.specialization && (
                <p className="mt-3 text-sm text-white/90">
                  Specialization: {doctor.specialization}
                </p>
              )}

              <p className="mt-2 text-sm text-white/80">
                Manage your patients and appointments.
              </p>
            </div>

            <Link
              href="/dashboard/doctor/schedule"
              className="inline-flex items-center justify-center rounded-lg bg-white px-5 py-3 text-sm font-semibold text-[#396CF0] transition hover:bg-blue-50"
            >
              <CalendarDays size={18} className="mr-2" />
              Manage Schedule
            </Link>

          </section>

          {/* Statistics */}
          <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${stat.color}`}>
                  {stat.icon}
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-[#161C2D]">
                    {stat.value}
                  </h2>

                  <p className="text-sm text-slate-500">
                    {stat.label}
                  </p>
                </div>
              </div>
            ))}
          </section>

          {/* Quick Links */}
          <section>
            <h2 className="mb-4 text-xl font-bold text-[#161C2D]">
              Quick Actions
            </h2>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">

              <QuickLink
                href="/dashboard/doctor/appointments"
                icon={<ClipboardList size={26} />}
                title="My Appointments"
                description="View and manage patient bookings."
              />

              <QuickLink
                href="/dashboard/doctor/schedule"
                icon={<CalendarDays size={26} />}
                title="My Schedule"
                description="Manage your available days and hours."
              />

              <QuickLink
                href="/dashboard/doctor/profile"
                icon={<Settings size={26} />}
                title="Profile Settings"
                description="View your doctor account information."
              />

            </div>
          </section>

          {/* Today's Appointments */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-bold text-[#161C2D]">
                  Today's Appointments
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Your patient appointments for today.
                </p>
              </div>

              <Link
                href="/dashboard/doctor/appointments"
                className="text-sm font-semibold text-[#396CF0] hover:underline"
              >
                View All
              </Link>
            </div>

            {error ? (
              <div className="py-8 text-center">
                <p className="text-sm text-red-500">
                  Failed to load appointments.
                </p>

                <button
                  onClick={() => mutate()}
                  className="mt-3 text-sm font-semibold text-[#396CF0]"
                >
                  Try Again
                </button>
              </div>
            ) : todayAppointments.length === 0 ? (
              <div className="py-10 text-center">
                <CalendarDays
                  size={38}
                  className="mx-auto text-slate-300"
                />

                <p className="mt-3 font-semibold text-[#161C2D]">
                  No Appointments for Today
                </p>

                <p className="mt-1 text-sm text-slate-500">
                  Your upcoming patient bookings will appear here.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {todayAppointments.slice(0, 5).map((appointment) => (
                  <div
                    key={appointment._id}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-100 bg-slate-50 p-4"
                  >
                    <div>
                      <p className="font-semibold text-[#161C2D]">
                        {appointment.patientEmail}
                      </p>

                      <p className="mt-1 text-sm text-slate-500">
                        {appointment.appointmentTime}
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="text-sm font-semibold text-[#161C2D]">
                        ৳{appointment.fee}
                      </span>

                      <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold capitalize text-blue-700">
                        {appointment.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}

          </section>

        </div>
      </div>
    </ProtectedRoute>
  );
}

function QuickLink({ href, icon, title, description }) {
  return (
    <Link
      href={href}
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
    >
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-[#396CF0]">
        {icon}
      </div>

      <h3 className="font-bold text-[#161C2D]">
        {title}
      </h3>

      <p className="mt-2 text-sm text-slate-500">
        {description}
      </p>
    </Link>
  );
}
