
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { fetcher } from "@/lib/api";
import toast from "react-hot-toast";

export default function DoctorBooking({ doctor, schedule }) {
  const router = useRouter();

  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [loading, setLoading] = useState(false);

  const today = new Date().toLocaleDateString("en-CA", {
    timeZone: "Asia/Dhaka",
  });

  const availableDays = (schedule?.days || []).filter(
    (day) => day.date >= today
  );

  const selectedDay = availableDays.find(
    (day) => day.date === selectedDate
  );

  const availableSlots = selectedDay?.slots || [];

  const handleBooking = async (e) => {
    e.preventDefault();

    if (!selectedDate || !selectedTime) {
      toast.error("Please select appointment date and time.");
      return;
    }

    try {
      setLoading(true);

      const result = await fetcher("/appointments", {
        method: "POST",
        body: JSON.stringify({
          doctorId: doctor._id,
          appointmentDate: selectedDate,
          appointmentTime: selectedTime,
        }),
      });

      if (!result.success) {
        throw new Error(result.message || "Booking failed.");
      }

      toast.success("Appointment booked successfully!");

      router.push("/dashboard/patient/appointments");
      router.refresh();
    } catch (error) {
      toast.error(error.message || "Unable to book appointment.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="sticky top-24 rounded-3xl border bg-white p-8 shadow-sm">
      <h3 className="text-2xl font-bold text-slate-900">
        Book Appointment
      </h3>

      <p className="mt-2 text-sm text-slate-500">
        Schedule a consultation with this doctor.
      </p>

      <div className="mt-6">
        <p className="text-sm text-slate-500">
          Consultation Fee
        </p>

        <h2 className="text-4xl font-black text-blue-700">
          ৳{doctor.fee ?? 0}
        </h2>
      </div>

      <form onSubmit={handleBooking} className="mt-8 space-y-5">
        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-700">
            Select Appointment Date
          </label>

          <select
            value={selectedDate}
            onChange={(e) => {
              setSelectedDate(e.target.value);
              setSelectedTime("");
            }}
            required
            className="w-full rounded-xl border p-3 text-sm"
          >
            <option value="">Select Available Date</option>

            {availableDays.map((day) => (
              <option key={day.date} value={day.date}>
                {day.day} - {day.date}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-700">
            Select Available Time
          </label>

          <select
            value={selectedTime}
            onChange={(e) => setSelectedTime(e.target.value)}
            required
            disabled={!selectedDate}
            className="w-full rounded-xl border p-3 text-sm disabled:bg-slate-100"
          >
            <option value="">Select Time Slot</option>

            {availableSlots.map((slot) => (
              <option
                key={slot.time}
                value={slot.time}
                disabled={slot.status !== "available"}
              >
                {slot.range || slot.time}
                {slot.status === "booked" ? " (Booked)" : ""}
              </option>
            ))}
          </select>
        </div>

        {selectedDate && availableSlots.length === 0 && (
          <p className="text-sm text-amber-600">
            No available slots for this date.
          </p>
        )}

        {!schedule?.days?.length && (
          <p className="rounded-xl bg-amber-50 p-3 text-sm text-amber-700">
            This doctor has not added an appointment schedule yet.
          </p>
        )}

        <button
          type="submit"
          disabled={loading || !selectedDate || !selectedTime}
          className="w-full rounded-xl bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? "Booking..." : "Book Appointment"}
        </button>
      </form>

      <p className="mt-4 text-xs leading-5 text-slate-500">
        After successful booking, you can complete your payment
        from the My Appointments page.
      </p>
    </div>
  );
}
