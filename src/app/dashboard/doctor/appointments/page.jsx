
"use client";

import { useState } from "react";
import useSWR from "swr";
import { fetcher } from "@/lib/api";
import ProtectedRoute from "@/components/ProtectedRoute";
import Loading from "@/components/Loading";
import toast from "react-hot-toast";

const statuses = [
  "all",
  "pending",
  "confirmed",
  "completed",
  "cancelled",
];

export default function DoctorAppointments() {
  const [filter, setFilter] = useState("all");
  const [updatingId, setUpdatingId] = useState(null);

  const {
    data,
    error,
    isLoading,
    mutate,
  } = useSWR(
    "/appointments/doctor-appointments?page=1&limit=50",
    fetcher
  );

  const appointments = Array.isArray(data?.appointments)
    ? data.appointments
    : [];

  const filteredAppointments = appointments.filter((appointment) => {
    if (filter === "all") return true;
    return appointment.status === filter;
  });

  const updateStatus = async (id, status) => {
    try {
      setUpdatingId(id);

      await fetcher(`/appointments/${id}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status }),
      });

      toast.success(`Appointment ${status} successfully`);
      await mutate();
    } catch (error) {
      toast.error(error.message || "Failed to update appointment");
    } finally {
      setUpdatingId(null);
    }
  };

  if (isLoading) {
    return (
      <ProtectedRoute allowedRoles={["doctor"]}>
        <Loading />
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute allowedRoles={["doctor"]}>
      <div className="min-h-screen bg-[#F8FAFC] p-4 sm:p-6">
        <div className="mx-auto max-w-7xl">

          {/* Header */}
          <div className="mb-8">
            <p className="text-sm font-semibold uppercase tracking-wider text-[#396CF0]">
              Doctor Portal
            </p>

            <h1 className="mt-2 text-3xl font-bold text-[#161C2D]">
              Doctor Appointments
            </h1>

            <p className="mt-2 text-slate-500">
              Manage your patient appointments and booking status.
            </p>
          </div>

          {/* Summary */}
          <div className="mb-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {[
              ["Total", appointments.length],
              ["Pending", appointments.filter((a) => a.status === "pending").length],
              ["Confirmed", appointments.filter((a) => a.status === "confirmed").length],
              ["Completed", appointments.filter((a) => a.status === "completed").length],
            ].map(([label, value]) => (
              <div
                key={label}
                className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <p className="text-sm text-slate-500">{label}</p>
                <h2 className="mt-2 text-2xl font-bold text-[#161C2D]">
                  {value}
                </h2>
              </div>
            ))}
          </div>

          {/* Filters */}
          <div className="mb-6 flex flex-wrap gap-2">
            {statuses.map((status) => (
              <button
                key={status}
                onClick={() => setFilter(status)}
                className={`rounded-lg px-4 py-2 text-sm font-medium capitalize transition ${
                  filter === status
                    ? "bg-[#396CF0] text-white"
                    : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                }`}
              >
                {status}
              </button>
            ))}
          </div>

          {/* Error */}
          {error ? (
            <div className="rounded-xl border border-red-100 bg-white p-8 text-center">
              <p className="font-medium text-red-600">
                Failed to load appointments.
              </p>
              <button
                onClick={() => mutate()}
                className="mt-3 text-sm font-semibold text-[#396CF0]"
              >
                Try Again
              </button>
            </div>
          ) : filteredAppointments.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center shadow-sm">
              <h2 className="text-xl font-semibold text-[#161C2D]">
                No Appointments Found
              </h2>
              <p className="mt-2 text-sm text-slate-500">
                There are no appointments in this category.
              </p>
            </div>
          ) : (
            <div className="grid gap-4">
              {filteredAppointments.map((appointment) => {
                const isUpdating = updatingId === appointment._id;

                return (
                  <div
                    key={appointment._id}
                    className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
                  >
                    {/* Patient and Status */}
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <h3 className="text-lg font-bold text-[#161C2D]">
                          {appointment.patientEmail || "Patient"}
                        </h3>

                        <p className="mt-1 text-sm text-slate-500">
                          Appointment ID: {appointment._id}
                        </p>
                      </div>

                      <StatusBadge status={appointment.status} />
                    </div>

                    {/* Appointment Details */}
                    <div className="mt-6 grid gap-5 sm:grid-cols-3">
                      <Info
                        label="Appointment Date"
                        value={appointment.appointmentDate || "N/A"}
                      />

                      <Info
                        label="Appointment Time"
                        value={appointment.appointmentTime || "N/A"}
                      />

                      <Info
                        label="Payment Status"
                        value={appointment.paymentStatus || "unpaid"}
                      />
                    </div>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-5">
                      <p className="font-semibold text-[#161C2D]">
                        Consultation Fee: ৳{appointment.fee ?? 0}
                      </p>

                      {/* Status Actions */}
                      <div className="flex flex-wrap gap-2">
                        {appointment.status === "pending" &&
                          appointment.paymentStatus === "paid" && (
                            <button
                              disabled={isUpdating}
                              onClick={() =>
                                updateStatus(appointment._id, "confirmed")
                              }
                              className="rounded-lg bg-[#396CF0] px-4 py-2 text-sm font-semibold text-white hover:bg-[#2E5BDB] disabled:opacity-50"
                            >
                              {isUpdating ? "Updating..." : "Confirm"}
                            </button>
                          )}

                        {appointment.status === "confirmed" &&
                          appointment.paymentStatus === "paid" && (
                            <button
                              disabled={isUpdating}
                              onClick={() =>
                                updateStatus(appointment._id, "completed")
                              }
                              className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700 disabled:opacity-50"
                            >
                              {isUpdating ? "Updating..." : "Complete"}
                            </button>
                          )}

                        {(appointment.status === "pending" ||
                          appointment.status === "confirmed") && (
                          <button
                            disabled={isUpdating}
                            onClick={() => {
                              const confirmed = window.confirm(
                                "Are you sure you want to cancel this appointment?"
                              );

                              if (confirmed) {
                                updateStatus(appointment._id, "cancelled");
                              }
                            }}
                            className="rounded-lg border border-red-200 px-4 py-2 text-sm font-semibold text-red-600 hover:bg-red-50 disabled:opacity-50"
                          >
                            Cancel
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

        </div>
      </div>
    </ProtectedRoute>
  );
}

function Info({ label, value }) {
  return (
    <div>
      <p className="text-sm text-slate-500">{label}</p>
      <p className="mt-1 font-medium text-[#161C2D]">{value}</p>
    </div>
  );
}

function StatusBadge({ status }) {
  const colors = {
    pending: "bg-amber-100 text-amber-800",
    confirmed: "bg-blue-100 text-blue-700",
    completed: "bg-emerald-100 text-emerald-700",
    cancelled: "bg-red-100 text-red-700",
  };

  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${
        colors[status] || "bg-slate-100 text-slate-600"
      }`}
    >
      {status || "unknown"}
    </span>
  );
}
