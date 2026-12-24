
"use client";

import useSWR from "swr";
import { fetcher } from "@/lib/api";
import ProtectedRoute from "@/components/ProtectedRoute";

export default function AdminAppointmentsPage() {
  const { data, error, isLoading, mutate } = useSWR(
    "/appointments/admin/all?page=1&limit=50",
    fetcher
  );

  const appointments = Array.isArray(data?.appointments)
    ? data.appointments
    : [];

  if (isLoading) {
    return (
      <ProtectedRoute allowedRoles={["admin"]}>
        <div className="p-6">Loading appointments...</div>
      </ProtectedRoute>
    );
  }

  if (error) {
    return (
      <ProtectedRoute allowedRoles={["admin"]}>
        <div className="p-6">
          <p className="mb-4 text-red-500">
            Failed to load appointments.
          </p>
          <button
            onClick={() => mutate()}
            className="rounded-md bg-blue-600 px-4 py-2 text-white"
          >
            Try Again
          </button>
        </div>
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute allowedRoles={["admin"]}>
      <div className="p-4 sm:p-6">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-slate-800">
            Appointments
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            View and monitor patient appointments.
          </p>
        </div>

        <div className="mb-5 rounded-lg border bg-white p-4">
          <p className="text-sm text-slate-500">
            Appointments loaded
          </p>
          <p className="mt-1 text-2xl font-bold text-slate-800">
            {appointments.length}
          </p>
          <p className="mt-1 text-xs text-slate-400">
            Showing up to 50 appointments
          </p>
        </div>

        {appointments.length === 0 ? (
          <div className="rounded-xl border bg-white p-8 text-center">
            <h2 className="font-semibold text-slate-700">
              No appointments found
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Patient appointments will appear here.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto rounded-xl border bg-white">
            <table className="w-full min-w-[750px] text-left text-sm">
              <thead className="bg-slate-50 text-slate-600">
                <tr>
                  <th className="px-4 py-3">Doctor</th>
                  <th className="px-4 py-3">Patient</th>
                  <th className="px-4 py-3">Date</th>
                  <th className="px-4 py-3">Time</th>
                  <th className="px-4 py-3">Fee (BDT)</th>
                  <th className="px-4 py-3">Payment</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>

              <tbody className="divide-y">
                {appointments.map((appointment) => (
                  <tr key={appointment._id} className="text-slate-700">
                    <td className="px-4 py-3 font-medium">
                      {appointment.doctorName || "N/A"}
                    </td>

                    <td className="px-4 py-3">
                      {appointment.patientEmail || "N/A"}
                    </td>

                    <td className="px-4 py-3">
                      {appointment.appointmentDate || "N/A"}
                    </td>

                    <td className="px-4 py-3">
                      {appointment.appointmentTime || "N/A"}
                    </td>

                    <td className="px-4 py-3">
                      ৳{appointment.fee ?? 0}
                    </td>

                    <td className="px-4 py-3">
                      <span className="capitalize">
                        {appointment.paymentStatus || "unpaid"}
                      </span>
                    </td>

                    <td className="px-4 py-3">
                      <span className="rounded-full bg-slate-100 px-3 py-1 text-xs capitalize">
                        {appointment.status || "pending"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </ProtectedRoute>
  );
}
