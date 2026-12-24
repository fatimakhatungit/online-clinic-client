
"use client";

import useSWR from "swr";
import { fetcher } from "@/lib/api";
import StripePayment from "@/components/StripePayment";
import { Button, Chip } from "@heroui/react";
import { useState } from "react";
import Link from "next/link";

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
  if (!date) return "Not available";

  return new Date(`${date}T00:00:00+06:00`).toLocaleDateString(
    "en-BD",
    {
      day: "numeric",
      month: "long",
      year: "numeric",
    }
  );
};

export default function AppointmentsPage() {
  const [cancellingId, setCancellingId] = useState(null);
  const [payingAppointment, setPayingAppointment] = useState(null);
  const [message, setMessage] = useState("");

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

  const handleCancel = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to cancel this appointment?"
    );

    if (!confirmed) return;

    try {
      setCancellingId(id);
      setMessage("");

      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/appointments/${id}/cancel`,
        {
          method: "PATCH",
          credentials: "include",
        }
      );

      const result = await res.json();

      if (!res.ok) {
        throw new Error(
          result.message || "Failed to cancel appointment"
        );
      }

      setMessage("Appointment cancelled successfully.");

      await mutate();
    } catch (err) {
      setMessage(err.message || "Something went wrong.");
    } finally {
      setCancellingId(null);
    }
  };

  const handlePaymentSuccess = async () => {
    setPayingAppointment(null);
    setMessage("Payment completed successfully!");
    await mutate();
  };

  if (isLoading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <p className="text-slate-500">
          Loading appointments...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 text-center">
        <h2 className="text-2xl font-bold text-slate-800">
          Unable to load appointments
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

        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-semibold text-[#396CF0]">
              PATIENT DASHBOARD
            </p>

            <h1 className="mt-2 text-3xl font-bold text-[#161C2D]">
              My Appointments
            </h1>

            <p className="mt-2 text-slate-500">
              Manage and track your doctor appointments.
            </p>
          </div>

          <div className="flex gap-3">
            <Button
              variant="bordered"
              onPress={() => mutate()}
              className="border-slate-200"
            >
              Refresh
            </Button>

            <Link href="/doctors">
              <Button className="bg-[#396CF0] font-semibold text-white">
                Book Appointment
              </Button>
            </Link>
          </div>
        </div>

        {message && (
          <div className="mb-5 rounded-xl bg-white p-4 text-sm text-slate-700 shadow-sm">
            {message}
          </div>
        )}

        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">
              Total Appointments
            </p>
            <h2 className="mt-2 text-3xl font-bold text-[#161C2D]">
              {data?.pagination?.totalAppointments ?? appointments.length}
            </h2>
          </div>

          <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">
              Pending Appointments
            </p>
            <h2 className="mt-2 text-3xl font-bold text-amber-500">
              {appointments.filter((a) => a.status === "pending").length}
            </h2>
          </div>

          <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">
              Completed Appointments
            </p>
            <h2 className="mt-2 text-3xl font-bold text-green-600">
              {appointments.filter((a) => a.status === "completed").length}
            </h2>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
          <h2 className="mb-6 text-xl font-bold text-[#161C2D]">
            Appointment History
          </h2>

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

                      <p className="mt-1 text-xs text-slate-400">
                        Appointment ID: {appointment._id}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <Chip
                        color={getStatusColor(appointment.status)}
                        variant="flat"
                        size="sm"
                      >
                        {appointment.status}
                      </Chip>

                      <Chip
                        color={getStatusColor(appointment.paymentStatus)}
                        variant="flat"
                        size="sm"
                      >
                        Payment: {appointment.paymentStatus}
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
                        Consultation Fee
                      </p>
                      <p className="mt-2 font-semibold text-[#396CF0]">
                        ৳{appointment.fee ?? 0}
                      </p>
                    </div>

                    <div className="rounded-lg bg-slate-50 p-4">
                      <p className="text-xs uppercase text-slate-500">
                        Booking Date
                      </p>
                      <p className="mt-2 font-semibold text-slate-800">
                        {appointment.createdAt
                          ? new Date(appointment.createdAt).toLocaleDateString("en-BD")
                          : "Not available"}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap justify-end gap-3">
                    {appointment.status === "pending" &&
                      appointment.paymentStatus === "unpaid" && (
                        <>
                          <Button
                            className="bg-[#396CF0] text-white"
                            size="sm"
                            onPress={() => {
                              setMessage("");
                              setPayingAppointment(appointment);
                            }}
                          >
                            Pay Now
                          </Button>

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
                        </>
                      )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {payingAppointment && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/50 p-4">
          <div className="my-auto w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-5">
              <h2 className="text-xl font-bold text-[#161C2D]">
                Complete Payment
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                Appointment with Dr. {payingAppointment.doctorName}
              </p>

              <p className="mt-2 text-lg font-bold text-[#396CF0]">
                Amount: ৳{payingAppointment.fee}
              </p>
            </div>

            <StripePayment
              appointmentId={payingAppointment._id}
              onSuccess={handlePaymentSuccess}
              onClose={() => setPayingAppointment(null)}
            />
          </div>
        </div>
      )}
    </div>
  );
}
