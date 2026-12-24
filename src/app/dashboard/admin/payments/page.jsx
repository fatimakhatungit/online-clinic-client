
"use client";

import useSWR from "swr";
import { fetcher } from "@/lib/api";
import { CreditCard } from "lucide-react";
import ProtectedRoute from "@/components/ProtectedRoute";

export default function AdminPaymentsPage() {
  const { data, error, isLoading, mutate } = useSWR(
    "/appointments/admin/all?page=1&limit=50",
    fetcher
  );

  const appointments = Array.isArray(data?.appointments)
    ? data.appointments
    : [];

  const payments = appointments.filter(
    (appointment) => appointment.paymentStatus === "paid"
  );

  const totalRevenue = payments.reduce(
    (sum, payment) => sum + Number(payment.fee || 0),
    0
  );

  if (isLoading) {
    return (
      <ProtectedRoute allowedRoles={["admin"]}>
        <p className="p-6">Loading payments...</p>
      </ProtectedRoute>
    );
  }

  if (error) {
    return (
      <ProtectedRoute allowedRoles={["admin"]}>
        <div className="p-6">
          <p className="mb-4 text-red-500">
            Failed to load payment records.
          </p>
          <button
            onClick={() => mutate()}
            className="rounded-lg bg-blue-600 px-4 py-2 text-white"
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
            Payment Management
          </h1>
          <p className="mt-2 text-sm text-white/80">
            Monitor successful appointment payments.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border bg-white p-5">
            <p className="text-sm text-slate-500">
              Successful Transactions
            </p>
            <h2 className="mt-2 text-3xl font-bold">
              {payments.length}
            </h2>
          </div>

          <div className="rounded-xl border bg-white p-5">
            <p className="text-sm text-slate-500">
              Total Revenue
            </p>
            <h2 className="mt-2 text-3xl font-bold">
              ৳{totalRevenue.toLocaleString("en-BD")}
            </h2>
          </div>

          <div className="rounded-xl border bg-white p-5">
            <p className="text-sm text-slate-500">
              Unpaid Appointments
            </p>
            <h2 className="mt-2 text-3xl font-bold text-orange-500">
              {
                appointments.filter(
                  (appointment) =>
                    appointment.paymentStatus !== "paid"
                ).length
              }
            </h2>
          </div>
        </div>

        <div className="overflow-hidden rounded-xl border bg-white">
          <div className="border-b p-5">
            <h2 className="text-lg font-bold text-slate-800">
              Transaction History
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Showing paid appointments from the latest 50 records.
            </p>
          </div>

          {payments.length === 0 ? (
            <div className="p-8 text-center">
              <CreditCard className="mx-auto mb-3 text-slate-400" size={32} />
              <p className="font-semibold text-slate-700">
                No successful payments yet
              </p>
              <p className="mt-1 text-sm text-slate-500">
                Verified payments will appear here.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[650px] text-left text-sm">
                <thead className="bg-slate-50 text-slate-600">
                  <tr>
                    <th className="p-4">Appointment</th>
                    <th className="p-4">Patient</th>
                    <th className="p-4">Amount</th>
                    <th className="p-4">Payment Status</th>
                    <th className="p-4">Appointment Date</th>
                  </tr>
                </thead>

                <tbody className="divide-y">
                  {payments.map((payment) => (
                    <tr key={payment._id}>
                      <td className="p-4 font-medium">
                        <div className="flex items-center gap-2">
                          <CreditCard size={17} />
                          <span>
                            {payment._id.slice(-8)}
                          </span>
                        </div>
                      </td>

                      <td className="p-4">
                        {payment.patientEmail || "N/A"}
                      </td>

                      <td className="p-4 font-semibold">
                        ৳{Number(payment.fee || 0).toLocaleString("en-BD")}
                      </td>

                      <td className="p-4">
                        <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700">
                          Paid
                        </span>
                      </td>

                      <td className="p-4">
                        {payment.appointmentDate || "N/A"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </ProtectedRoute>
  );
}
