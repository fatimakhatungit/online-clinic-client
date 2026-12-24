
"use client";

import { useState } from "react";
import useSWR from "swr";
import Link from "next/link";
import { Button, Chip } from "@heroui/react";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

// Backend uses HttpOnly cookie authentication
const fetcher = async (url) => {
  const res = await fetch(`${API_URL}${url}`, {
    credentials: "include",
    cache: "no-store",
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Something went wrong");
  }

  return data;
};

const getStatusColor = (status) => {
  switch (status) {
    case "confirmed":
    case "paid":
      return "success";
    case "pending":
      return "warning";
    case "completed":
      return "primary";
    case "cancelled":
    case "unpaid":
      return "danger";
    default:
      return "default";
  }
};

const formatDate = (date) => {
  if (!date) return "Date not available";

  return new Date(`${date}T00:00:00+06:00`).toLocaleDateString(
    "en-BD",
    {
      day: "numeric",
      month: "long",
      year: "numeric",
    }
  );
};

export default function DashboardPage() {
  const [cancellingId, setCancellingId] = useState(null);
  const [actionMessage, setActionMessage] = useState("");

  const {
    data: profileData,
    error: profileError,
    isLoading: profileLoading,
  } = useSWR("/auth/me", fetcher);

  const {
    data: appointmentData,
    error: appointmentError,
    isLoading: appointmentsLoading,
    mutate,
  } = useSWR("/appointments/my-appointments?page=1&limit=50", fetcher);

  const user = profileData?.user || profileData?.data?.user || null;

  const appointments = Array.isArray(appointmentData?.appointments)
    ? appointmentData.appointments
    : [];

  const today = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Dhaka",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());

  const upcomingAppointments = appointments.filter(
    (appointment) =>
      ["pending", "confirmed"].includes(appointment.status) &&
      appointment.appointmentDate >= today
  );

  const completedAppointments = appointments.filter(
    (appointment) => appointment.status === "completed"
  );

  const paidAppointments = appointments.filter(
    (appointment) => appointment.paymentStatus === "paid"
  );

  const totalPaid = paidAppointments.reduce(
    (total, appointment) => total + Number(appointment.fee || 0),
    0
  );

  const handleCancel = async (appointmentId) => {
    const confirmed = window.confirm(
      "Are you sure you want to cancel this appointment?"
    );

    if (!confirmed) return;

    try {
      setCancellingId(appointmentId);
      setActionMessage("");

      const res = await fetch(
        `${API_URL}/appointments/${appointmentId}/cancel`,
        {
          method: "PATCH",
          credentials: "include",
        }
      );

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Unable to cancel appointment");
      }

      setActionMessage("Appointment cancelled successfully.");
      await mutate();
    } catch (error) {
      setActionMessage(error.message);
    } finally {
      setCancellingId(null);
    }
  };

  if (profileLoading || appointmentsLoading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <p className="text-slate-500">Loading your dashboard...</p>
      </div>
    );
  }

  if (profileError || appointmentError) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 text-center">
        <h2 className="text-2xl font-bold text-slate-800">
          Unable to load dashboard
        </h2>
        <p className="mt-3 text-slate-500">
          {profileError?.message || appointmentError?.message}
        </p>
        <Button
          className="mt-5 bg-[#396CF0] text-white"
          onPress={() => window.location.reload()}
        >
          Try Again
        </Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-semibold text-[#396CF0]">
              PATIENT DASHBOARD
            </p>

            <h1 className="mt-2 text-3xl font-bold text-[#161C2D]">
              Welcome, {user?.name || "Patient"}
            </h1>

            <p className="mt-2 text-slate-500">
              Manage your appointments and healthcare activities.
            </p>
          </div>

          <Link href="/doctors">
            <Button className="bg-[#396CF0] font-semibold text-white">
              Book an Appointment
            </Button>
          </Link>
        </div>

        {/* Statistics */}
        <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">

          <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">Total Appointments</p>
            <h2 className="mt-3 text-3xl font-bold text-[#161C2D]">
              {appointments.length}
            </h2>
          </div>

          <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">Upcoming Appointments</p>
            <h2 className="mt-3 text-3xl font-bold text-[#396CF0]">
              {upcomingAppointments.length}
            </h2>
          </div>

          <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">Completed Appointments</p>
            <h2 className="mt-3 text-3xl font-bold text-green-600">
              {completedAppointments.length}
            </h2>
          </div>

          <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">Total Paid</p>
            <h2 className="mt-3 text-3xl font-bold text-[#161C2D]">
              ৳{totalPaid}
            </h2>
          </div>

        </div>

        {/* Profile */}
        <div className="mb-8 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-bold text-[#161C2D]">
            My Profile
          </h2>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <p className="text-sm text-slate-500">Full Name</p>
              <p className="mt-1 font-semibold text-slate-800">
                {user?.name || "Not available"}
              </p>
            </div>

            <div>
              <p className="text-sm text-slate-500">Email Address</p>
              <p className="mt-1 font-semibold text-slate-800">
                {user?.email || "Not available"}
              </p>
            </div>

            <div>
              <p className="text-sm text-slate-500">Account Role</p>
              <p className="mt-1 font-semibold capitalize text-slate-800">
                {user?.role || "Patient"}
              </p>
            </div>

            <div>
              <p className="text-sm text-slate-500">Account Status</p>
              <div className="mt-1">
                <Chip color="success" size="sm">
                  {user?.status || "Active"}
                </Chip>
              </div>
            </div>
          </div>
        </div>

        {/* Appointments */}
        <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">

          <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-xl font-bold text-[#161C2D]">
                My Appointments
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                View and manage your doctor appointments.
              </p>
            </div>

            <Button
              variant="bordered"
              onPress={() => mutate()}
              className="border-slate-200"
            >
              Refresh
            </Button>
          </div>

          {actionMessage && (
            <p className="mb-5 rounded-lg bg-slate-50 p-3 text-sm text-slate-700">
              {actionMessage}
            </p>
          )}

          {appointments.length === 0 ? (
            <div className="rounded-xl bg-slate-50 px-5 py-16 text-center">
              <h3 className="text-xl font-bold text-[#161C2D]">
                No Appointments Found
              </h3>

              <p className="mt-2 text-slate-500">
                You have not booked any appointments yet.
              </p>

              <Link href="/doctors">
                <Button className="mt-5 bg-[#396CF0] text-white">
                  Find a Doctor
                </Button>
              </Link>
            </div>
          ) : (
            <div className="space-y-5">
              {appointments.map((appointment) => (
                <div
                  key={appointment._id}
                  className="rounded-xl border border-slate-100 p-5 transition hover:shadow-sm"
                >
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">

                    <div>
                      <h3 className="text-lg font-bold text-[#161C2D]">
                        Dr. {appointment.doctorName || "Doctor"}
                      </h3>

                      <p className="mt-1 text-sm text-slate-500">
                        Appointment #{appointment._id}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <Chip
                        color={getStatusColor(appointment.status)}
                        size="sm"
                        variant="flat"
                      >
                        {appointment.status || "Unknown"}
                      </Chip>

                      <Chip
                        color={getStatusColor(appointment.paymentStatus)}
                        size="sm"
                        variant="flat"
                      >
                        Payment: {appointment.paymentStatus || "Unknown"}
                      </Chip>
                    </div>

                  </div>

                  <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

                    <div className="rounded-lg bg-slate-50 p-4">
                      <p className="text-xs uppercase text-slate-500">
                        Appointment Date
                      </p>
                      <p className="mt-2 font-semibold text-slate-800">
                        {formatDate(appointment.appointmentDate)}
                      </p>
                    </div>

                    <div className="rounded-lg bg-slate-50 p-4">
                      <p className="text-xs uppercase text-slate-500">
                        Appointment Time
                      </p>
                      <p className="mt-2 font-semibold text-slate-800">
                        {appointment.appointmentTime || "Not available"}
                      </p>
                    </div>

                    <div className="rounded-lg bg-slate-50 p-4">
                      <p className="text-xs uppercase text-slate-500">
                        Doctor
                      </p>
                      <p className="mt-2 font-semibold text-slate-800">
                        {appointment.doctorName || "Not available"}
                      </p>
                    </div>

                    <div className="rounded-lg bg-slate-50 p-4">
                      <p className="text-xs uppercase text-slate-500">
                        Consultation Fee
                      </p>
                      <p className="mt-2 font-semibold text-[#396CF0]">
                        ৳{appointment.fee ?? 0}
                      </p>
                    </div>

                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                    <p className="text-xs text-slate-400">
                      Booked on:{" "}
                      {appointment.createdAt
                        ? new Date(appointment.createdAt).toLocaleDateString("en-BD")
                        : "Not available"}
                    </p>

                    {appointment.status === "pending" &&
                      appointment.paymentStatus === "unpaid" && (
                        <Button
                          color="danger"
                          variant="flat"
                          size="sm"
                          isLoading={cancellingId === appointment._id}
                          isDisabled={cancellingId !== null}
                          onPress={() => handleCancel(appointment._id)}
                        >
                          Cancel Appointment
                        </Button>
                      )}
                  </div>

                </div>
              ))}
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
