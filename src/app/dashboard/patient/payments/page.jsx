
"use client";

import useSWR from "swr";
import { fetcher } from "@/lib/api";
import { Button, Chip } from "@heroui/react";
import Link from "next/link";

export default function PaymentsPage() {
  const {
    data,
    error,
    isLoading,
    mutate,
  } = useSWR(
    "/appointments/my-appointments?page=1&limit=50",
    fetcher
  );

  const appointments = Array.isArray(data?.appointments)
    ? data.appointments
    : [];

  const payments = appointments.filter(
    (appointment) => appointment.paymentStatus === "paid"
  );

  const totalPaid = payments.reduce(
    (total, payment) => total + Number(payment.fee || 0),
    0
  );

  const formatDate = (date) => {
    if (!date) return "Not available";

    return new Date(date).toLocaleDateString("en-BD", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  if (isLoading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <p className="text-slate-500">Loading payment history...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 text-center">
        <h2 className="text-2xl font-bold text-slate-800">
          Unable to load payment history
        </h2>

        <p className="mt-3 text-slate-500">
          {error.message}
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
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-semibold text-[#396CF0]">
              PATIENT DASHBOARD
            </p>

            <h1 className="mt-2 text-3xl font-bold text-[#161C2D]">
              Payment History
            </h1>

            <p className="mt-2 text-slate-500">
              View your completed appointment payments.
            </p>
          </div>

          <Button
            variant="bordered"
            className="border-slate-200"
            onPress={() => mutate()}
          >
            Refresh
          </Button>
        </div>

        {/* Summary */}
        <div className="mb-8 grid gap-5 sm:grid-cols-2">

          <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">
              Total Successful Payments
            </p>

            <h2 className="mt-3 text-3xl font-bold text-green-600">
              {payments.length}
            </h2>
          </div>

          <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">
              Total Amount Paid
            </p>

            <h2 className="mt-3 text-3xl font-bold text-[#396CF0]">
              ৳{totalPaid.toLocaleString("en-BD")}
            </h2>
          </div>

        </div>

        {/* Payment Table */}
        <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">

          <div className="border-b border-slate-100 p-6">
            <h2 className="text-xl font-bold text-[#161C2D]">
              Transaction Records
            </h2>
          </div>

          {payments.length === 0 ? (
            <div className="px-5 py-16 text-center">

              <h3 className="text-xl font-bold text-[#161C2D]">
                No Payments Found
              </h3>

              <p className="mt-2 text-slate-500">
                You don't have any successful payments yet.
              </p>

              <Link href="/doctors">
                <Button className="mt-5 bg-[#396CF0] text-white">
                  Book an Appointment
                </Button>
              </Link>

            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[700px] text-left">

                <thead className="bg-slate-50">
                  <tr>
                    <th className="px-6 py-4 text-sm font-semibold text-slate-600">
                      Appointment
                    </th>

                    <th className="px-6 py-4 text-sm font-semibold text-slate-600">
                      Doctor
                    </th>

                    <th className="px-6 py-4 text-sm font-semibold text-slate-600">
                      Amount
                    </th>

                    <th className="px-6 py-4 text-sm font-semibold text-slate-600">
                      Date
                    </th>

                    <th className="px-6 py-4 text-sm font-semibold text-slate-600">
                      Status
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {payments.map((payment) => (
                    <tr
                      key={payment._id}
                      className="border-t border-slate-100"
                    >
                      <td className="px-6 py-4 text-sm text-slate-600">
                        #{payment._id.slice(-8)}
                      </td>

                      <td className="px-6 py-4 text-sm font-semibold text-slate-800">
                        Dr. {payment.doctorName || "Doctor"}
                      </td>

                      <td className="px-6 py-4 text-sm font-bold text-[#396CF0]">
                        ৳{Number(payment.fee || 0).toLocaleString("en-BD")}
                      </td>

                      <td className="px-6 py-4 text-sm text-slate-600">
                        {formatDate(payment.updatedAt)}
                      </td>

                      <td className="px-6 py-4">
                        <Chip
                          color="success"
                          variant="flat"
                          size="sm"
                        >
                          Paid
                        </Chip>
                      </td>
                    </tr>
                  ))}
                </tbody>

              </table>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
