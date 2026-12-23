
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { CalendarDays, RefreshCw } from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

const days = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

// Format time: 09:00 => 09:00 AM
const formatTime = (time) => {
  if (!time) return "";

  const [hour, minute] = time.split(":").map(Number);

  if (Number.isNaN(hour) || Number.isNaN(minute)) {
    return time;
  }

  const period = hour >= 12 ? "PM" : "AM";
  const formattedHour = hour % 12 || 12;

  return `${String(formattedHour).padStart(2, "0")}:${String(
    minute
  ).padStart(2, "0")} ${period}`;
};

// Format date
const formatDate = (date) => {
  if (!date) return "";

  const parsedDate = new Date(`${date}T00:00:00`);

  if (Number.isNaN(parsedDate.getTime())) return "";

  return parsedDate.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
  });
};

// Get doctor image URL
const getImageUrl = (image) => {
  if (!image) return null;

  if (image.startsWith("http://") || image.startsWith("https://")) {
    return image;
  }

  if (!API_URL) return null;

  return `${API_URL.replace(/\/$/, "")}/${image.replace(/^\//, "")}`;
};

export default function DoctorsTimeTable() {
  const [doctors, setDoctors] = useState([]);
  const [weekStart, setWeekStart] = useState("");
  const [weekEnd, setWeekEnd] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch weekly schedule
  const fetchWeeklySchedule = async () => {
    try {
      setLoading(true);
      setError("");

      if (!API_URL) {
        throw new Error(
          "API URL is missing. Check NEXT_PUBLIC_API_URL."
        );
      }

      const response = await fetch(
        `${API_URL}/doctors/schedule/weekly`,
        {
          method: "GET",
          cache: "no-store",
        }
      );

      if (!response.ok) {
        throw new Error(
          `Unable to load doctors schedule (${response.status})`
        );
      }

      const data = await response.json();

      if (!data.success) {
        throw new Error(
          data.message || "Failed to load doctors schedule."
        );
      }

      setDoctors(
        Array.isArray(data.doctors) ? data.doctors : []
      );

      setWeekStart(data.weekStart || "");
      setWeekEnd(data.weekEnd || "");
    } catch (err) {
      console.error("Doctors schedule error:", err);

      setError(
        err.message || "Something went wrong while loading schedule."
      );

      setDoctors([]);
    } finally {
      setLoading(false);
    }
  };

  // Load schedule when component mounts
  useEffect(() => {
    fetchWeeklySchedule();
  }, []);

  // Safely get all doctor days
  const allDoctorDays = doctors.flatMap((doctor) =>
    Array.isArray(doctor.days) ? doctor.days : []
  );

  // Generate unique time rows
  const timeRows = [
    ...new Set(
      allDoctorDays.flatMap((day) =>
        Array.isArray(day.slots)
          ? day.slots
              .map((slot) => slot.time)
              .filter(Boolean)
          : []
      )
    ),
  ].sort((a, b) => {
    const [aHour, aMinute] = a.split(":").map(Number);
    const [bHour, bMinute] = b.split(":").map(Number);

    return (
      aHour * 60 + aMinute - (bHour * 60 + bMinute)
    );
  });

  // Get all doctors available at a specific day and time
  const getSlots = (dayName, time) => {
    const matchingSlots = [];

    doctors.forEach((doctor) => {
      const doctorDay = (doctor.days || []).find(
        (day) => day.day === dayName
      );

      if (!doctorDay || !Array.isArray(doctorDay.slots)) {
        return;
      }

      const slots = doctorDay.slots.filter(
        (slot) => slot.time === time
      );

      slots.forEach((slot) => {
        matchingSlots.push({
          ...slot,
          doctor,
        });
      });
    });

    return matchingSlots;
  };

  // Get date for weekday
  const getDayDate = (dayName) => {
    const doctorDay = allDoctorDays.find(
      (item) => item.day === dayName
    );

    return doctorDay?.date || "";
  };

  return (
    <section className="bg-[#F8F9FC] py-20 lg:py-24">
      {/* Section Heading */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-[#396CF0]/10 px-4 py-1 text-xs font-semibold text-[#396CF0]">
            Availability
          </span>

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#161C2D] sm:text-[34px]">
            Doctors Time Table
          </h2>

          <p className="mt-3 text-sm leading-7 text-[#64748B] sm:text-base">
            Find available doctors and choose a convenient time
            for your appointment.
          </p>

          {weekStart && weekEnd && (
            <div className="mt-4 inline-flex items-center gap-2 rounded-md bg-white px-4 py-2 text-sm text-[#64748B] shadow-sm">
              <CalendarDays
                size={16}
                className="text-[#396CF0]"
              />

              {formatDate(weekStart)} - {formatDate(weekEnd)}
            </div>
          )}
        </div>
      </div>

      {/* Loading */}
      {loading && (
        <div className="mx-auto mt-16 flex max-w-7xl items-center justify-center gap-3 px-4 py-16 text-[#64748B]">
          <span className="h-6 w-6 animate-spin rounded-full border-2 border-[#396CF0] border-t-transparent" />

          Loading doctors schedule...
        </div>
      )}

      {/* Error */}
      {!loading && error && (
        <div className="mx-auto mt-12 max-w-2xl rounded-lg border border-red-200 bg-red-50 p-6 text-center">
          <p className="text-sm text-red-600">
            {error}
          </p>

          <button
            type="button"
            onClick={fetchWeeklySchedule}
            className="mt-4 inline-flex items-center gap-2 rounded-md bg-[#396CF0] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#2E5BDB]"
          >
            <RefreshCw size={15} />
            Try Again
          </button>
        </div>
      )}

      {/* Empty */}
      {!loading && !error && doctors.length === 0 && (
        <div className="mx-auto mt-12 max-w-2xl rounded-lg border border-slate-200 bg-white p-10 text-center">
          <CalendarDays
            size={36}
            className="mx-auto text-[#396CF0]"
          />

          <h3 className="mt-4 text-lg font-semibold text-[#161C2D]">
            No Schedule Available
          </h3>

          <p className="mt-2 text-sm text-[#8492A6]">
            Doctors have not added their weekly availability yet.
          </p>
        </div>
      )}

      {/* Weekly Timetable */}
      {!loading && !error && doctors.length > 0 && (
        <div className="mt-12 w-full px-4 sm:px-6">
          <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white shadow-[0_6px_24px_rgba(22,28,45,0.05)]">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="min-w-[120px] border-r border-slate-200 px-4 py-5 text-center text-sm font-semibold text-[#161C2D]">
                    Time Table
                  </th>

                  {days.map((dayName) => (
                    <th
                      key={dayName}
                      className="min-w-[230px] border-r border-slate-200 px-4 py-5 text-center text-sm font-semibold text-[#161C2D] last:border-r-0"
                    >
                      {dayName}

                      <span className="mt-1 block text-xs font-normal text-[#8492A6]">
                        {formatDate(getDayDate(dayName))}
                      </span>
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {timeRows.length > 0 ? (
                  timeRows.map((time) => (
                    <tr
                      key={time}
                      className="border-b border-slate-200 last:border-b-0"
                    >
                      <th className="whitespace-nowrap border-r border-slate-200 px-4 py-6 text-center text-sm font-semibold text-[#161C2D]">
                        {formatTime(time)}
                      </th>

                      {days.map((dayName) => {
                        const slots = getSlots(dayName, time);

                        return (
                          <td
                            key={dayName}
                            className="min-w-[230px] border-r border-slate-200 p-3 align-top last:border-r-0"
                          >
                            {slots.length > 0 && (
                              <div className="space-y-4">
                                {slots.map((slot, index) => {
                                  const doctor = slot.doctor;
                                  const doctorId = doctor.doctorId;
                                  const imageUrl = getImageUrl(
                                    doctor.image
                                  );

                                  return (
                                    <div
                                      key={`${doctorId}-${slot.time}-${index}`}
                                      className="rounded-lg border border-slate-100 bg-white p-3"
                                    >
                                      {/* Doctor Information */}
                                      <div className="mb-3 flex items-center gap-3">
                                        <div className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full border border-slate-200 bg-slate-100">
                                          {imageUrl ? (
                                            <Image
                                              src={imageUrl}
                                              alt={doctor.name || "Doctor"}
                                              fill
                                              sizes="44px"
                                              unoptimized
                                              className="object-cover object-top"
                                            />
                                          ) : (
                                            <span className="text-sm font-bold text-[#396CF0]">
                                              {doctor.name
                                                ?.charAt(0)
                                                ?.toUpperCase() || "D"}
                                            </span>
                                          )}
                                        </div>

                                        <div className="min-w-0">
                                          <h6 className="truncate text-sm font-semibold text-[#161C2D]">
                                            {doctor.name || "Doctor"}
                                          </h6>

                                          <p className="truncate text-xs text-[#8492A6]">
                                            {doctor.specialization || "General"}
                                          </p>
                                        </div>
                                      </div>

                                      {/* Slot Information */}
                                      <div className="rounded border border-[#396CF0]/20 bg-[#396CF0]/10 px-2 py-2 text-center">
                                        <span className="block text-xs font-medium text-[#396CF0]">
                                          {slot.range || formatTime(slot.time)}
                                        </span>

                                        <span
                                          className={`mt-1 block text-[11px] font-semibold ${
                                            slot.status === "available"
                                              ? "text-green-600"
                                              : "text-red-500"
                                          }`}
                                        >
                                          {slot.status === "available"
                                            ? "Available"
                                            : "Booked"}
                                        </span>
                                      </div>

                                      {/* Booking Link */}
                                      {slot.status === "available" && doctorId && (
                                        <Link
                                          href={`/doctors/${doctorId}`}
                                          className="mt-2 block text-center text-xs font-semibold text-[#396CF0] transition hover:text-[#2E5BDB] hover:underline"
                                        >
                                          Book Appointment
                                        </Link>
                                      )}
                                    </div>
                                  );
                                })}
                              </div>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={8}
                      className="px-6 py-12 text-center text-sm text-[#8492A6]"
                    >
                      No time slots are available for this week.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Legend */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-6 text-xs text-[#64748B]">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-green-500" />
              Available
            </div>

            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-red-500" />
              Booked
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
