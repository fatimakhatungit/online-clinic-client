
"use client";

import { useEffect, useState } from "react";
import ProtectedRoute from "@/components/ProtectedRoute";
import Loading from "@/components/Loading";
import { fetcher } from "@/lib/api";
import toast from "react-hot-toast";
import {
  CalendarDays,
  Clock,
  Save,
  Plus,
  Trash2,
} from "lucide-react";

const WEEK_DAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

const INITIAL_DAY = {
  day: "Monday",
  startTime: "09:00",
  endTime: "17:00",
};

export default function DoctorSchedule() {
  const [schedule, setSchedule] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadSchedule();
  }, []);

  const loadSchedule = async () => {
    try {
      const data = await fetcher("/doctors/my-schedule");

      const savedDays = data.schedule?.days || data.days || [];

      setSchedule(savedDays);
    } catch (error) {
      console.error("Schedule loading error:", error);
      toast.error("Failed to load schedule");
    } finally {
      setLoading(false);
    }
  };

  const handleAddDay = () => {
    const usedDays = schedule.map((item) => item.day);

    const availableDay = WEEK_DAYS.find(
      (day) => !usedDays.includes(day)
    );

    if (!availableDay) {
      toast.error("All days have already been added");
      return;
    }

    setSchedule([
      ...schedule,
      {
        day: availableDay,
        startTime: "09:00",
        endTime: "17:00",
      },
    ]);
  };

  const handleChange = (index, field, value) => {
    setSchedule((previous) =>
      previous.map((item, i) =>
        i === index
          ? { ...item, [field]: value }
          : item
      )
    );
  };

  const handleRemoveDay = (index) => {
    setSchedule((previous) =>
      previous.filter((_, i) => i !== index)
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (schedule.length === 0) {
      toast.error("Please add at least one available day");
      return;
    }

    const selectedDays = schedule.map((item) => item.day);

    if (new Set(selectedDays).size !== selectedDays.length) {
      toast.error("A day cannot be added more than once");
      return;
    }

    for (const item of schedule) {
      if (!item.startTime || !item.endTime) {
        toast.error("Please fill in all time fields");
        return;
      }

      if (item.startTime >= item.endTime) {
        toast.error(
          `End time must be after start time on ${item.day}`
        );
        return;
      }
    }

    try {
      setSaving(true);

      const data = await fetcher("/doctors/my-schedule", {
        method: "PUT",
        body: JSON.stringify({ days: schedule }),
      });

      if (!data.success) {
        throw new Error(
          data.message || "Failed to save schedule"
        );
      }

      toast.success("Schedule saved successfully");

      await loadSchedule();
    } catch (error) {
      toast.error(error.message || "Failed to save schedule");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <ProtectedRoute allowedRoles={["doctor"]}>
        <Loading />
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute allowedRoles={["doctor"]}>
      <div className="min-h-screen bg-[#F8FAFC] px-4 py-8 sm:px-6">
        <div className="mx-auto max-w-4xl">

          {/* Header */}
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-[#396CF0]">
                Doctor Portal
              </p>

              <h1 className="mt-2 text-3xl font-bold text-[#161C2D]">
                Manage Schedule
              </h1>

              <p className="mt-2 text-sm text-slate-500">
                Set your weekly availability for patient appointments.
              </p>
            </div>

            <button
              type="button"
              onClick={handleAddDay}
              disabled={schedule.length >= 7}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#396CF0] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#2E5BDB] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Plus size={18} />
              Add Day
            </button>
          </div>

          {/* Information */}
          <div className="mb-6 flex gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4">
            <CalendarDays
              size={22}
              className="shrink-0 text-[#396CF0]"
            />

            <div>
              <h3 className="font-semibold text-[#161C2D]">
                Weekly Availability
              </h3>

              <p className="mt-1 text-sm leading-6 text-slate-600">
                Set your working days and consultation hours.
                Appointment slots are generated in 60-minute intervals.
              </p>
            </div>
          </div>

          {/* Schedule Form */}
          <form onSubmit={handleSubmit}>
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">

              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold text-[#161C2D]">
                    Weekly Schedule
                  </h2>

                  <p className="mt-1 text-sm text-slate-500">
                    {schedule.length} of 7 days configured
                  </p>
                </div>

                <Clock
                  size={25}
                  className="text-[#396CF0]"
                />
              </div>

              {schedule.length === 0 ? (
                <div className="rounded-xl border border-dashed border-slate-300 py-12 text-center">
                  <CalendarDays
                    size={40}
                    className="mx-auto text-slate-400"
                  />

                  <h3 className="mt-4 font-semibold text-[#161C2D]">
                    No Schedule Added
                  </h3>

                  <p className="mt-2 text-sm text-slate-500">
                    Add your available days to receive appointments.
                  </p>

                  <button
                    type="button"
                    onClick={handleAddDay}
                    className="mt-5 rounded-lg bg-[#396CF0] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#2E5BDB]"
                  >
                    Add Your First Day
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {schedule.map((item, index) => (
                    <div
                      key={`${item.day}-${index}`}
                      className="rounded-xl border border-slate-200 p-4"
                    >
                      <div className="grid gap-4 sm:grid-cols-[1fr_1fr_1fr_auto] sm:items-end">

                        {/* Day */}
                        <div>
                          <label className="mb-2 block text-sm font-medium text-slate-700">
                            Day
                          </label>

                          <select
                            value={item.day}
                            onChange={(e) =>
                              handleChange(
                                index,
                                "day",
                                e.target.value
                              )
                            }
                            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-3 text-sm outline-none focus:border-[#396CF0]"
                            required
                          >
                            {WEEK_DAYS.map((day) => (
                              <option
                                key={day}
                                value={day}
                                disabled={schedule.some(
                                  (other, i) =>
                                    i !== index && other.day === day
                                )}
                              >
                                {day}
                              </option>
                            ))}
                          </select>
                        </div>

                        {/* Start Time */}
                        <div>
                          <label className="mb-2 block text-sm font-medium text-slate-700">
                            Start Time
                          </label>

                          <input
                            type="time"
                            value={item.startTime}
                            onChange={(e) =>
                              handleChange(
                                index,
                                "startTime",
                                e.target.value
                              )
                            }
                            className="w-full rounded-lg border border-slate-200 px-3 py-3 text-sm outline-none focus:border-[#396CF0]"
                            required
                          />
                        </div>

                        {/* End Time */}
                        <div>
                          <label className="mb-2 block text-sm font-medium text-slate-700">
                            End Time
                          </label>

                          <input
                            type="time"
                            value={item.endTime}
                            onChange={(e) =>
                              handleChange(
                                index,
                                "endTime",
                                e.target.value
                              )
                            }
                            className="w-full rounded-lg border border-slate-200 px-3 py-3 text-sm outline-none focus:border-[#396CF0]"
                            required
                          />
                        </div>

                        {/* Remove */}
                        <button
                          type="button"
                          onClick={() => handleRemoveDay(index)}
                          title="Remove day"
                          className="flex h-11 w-11 items-center justify-center rounded-lg border border-red-100 text-red-500 transition hover:bg-red-50"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Save */}
              <div className="mt-7 border-t border-slate-100 pt-6">
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#396CF0] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#2E5BDB] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                >
                  <Save size={18} />
                  {saving ? "Saving..." : "Save Schedule"}
                </button>
              </div>
            </div>
          </form>

        </div>
      </div>
    </ProtectedRoute>
  );
}
