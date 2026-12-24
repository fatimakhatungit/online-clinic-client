
"use client";

import { useState } from "react";
import ProtectedRoute from "@/components/ProtectedRoute";
import {
  Pill,
  Plus,
  ClipboardList,
  CalendarDays,
  Info,
} from "lucide-react";

export default function DoctorPrescriptions() {
  const [showForm, setShowForm] = useState(false);

  return (
    <ProtectedRoute allowedRoles={["doctor"]}>
      <div className="min-h-screen bg-[#F8FAFC] p-4 py-8 sm:p-6">
        <div className="mx-auto max-w-7xl">

          {/* Header */}
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-[#396CF0]">
                Doctor Portal
              </p>

              <h1 className="mt-2 text-3xl font-bold text-[#161C2D]">
                Prescriptions
              </h1>

              <p className="mt-2 text-sm text-slate-500">
                Manage and prepare patient prescriptions.
              </p>
            </div>

            <button
              onClick={() => setShowForm(!showForm)}
              className="inline-flex items-center gap-2 rounded-lg bg-[#396CF0] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#2E5BDB]"
            >
              <Plus size={18} />
              {showForm ? "Close Form" : "New Prescription"}
            </button>
          </div>

          {/* Feature Notice */}
          <div className="mb-6 flex gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4">
            <Info className="mt-0.5 shrink-0 text-[#396CF0]" size={20} />

            <div>
              <h3 className="font-semibold text-[#161C2D]">
                Prescription Management
              </h3>

              <p className="mt-1 text-sm leading-6 text-slate-600">
                Prescription storage and management APIs are not
                available yet. The form below is a UI preview and
                does not save medical records.
              </p>
            </div>
          </div>

          {/* Preview Form */}
          {showForm && (
            <div className="mb-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="mb-5 text-xl font-bold text-[#161C2D]">
                Create Prescription
              </h2>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                }}
                className="space-y-5"
              >
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Appointment ID
                  </label>

                  <input
                    type="text"
                    disabled
                    placeholder="Prescription API not available"
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Diagnosis
                  </label>

                  <textarea
                    rows={3}
                    disabled
                    placeholder="Enter diagnosis"
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Medication
                  </label>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <input
                      disabled
                      placeholder="Medicine name"
                      className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm"
                    />

                    <input
                      disabled
                      placeholder="Dosage"
                      className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm"
                    />

                    <input
                      disabled
                      placeholder="Frequency"
                      className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm"
                    />

                    <input
                      disabled
                      placeholder="Duration"
                      className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Notes
                  </label>

                  <textarea
                    disabled
                    rows={2}
                    placeholder="Additional instructions"
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Follow-up Date
                  </label>

                  <input
                    type="date"
                    disabled
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm"
                  />
                </div>

                <button
                  type="button"
                  disabled
                  className="w-full cursor-not-allowed rounded-lg bg-slate-300 px-5 py-3 font-semibold text-white"
                >
                  Backend API Required
                </button>
              </form>
            </div>
          )}

          {/* Empty State */}
          <div className="rounded-2xl border border-slate-200 bg-white px-6 py-16 text-center shadow-sm">

            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-blue-50">
              <Pill size={38} className="text-[#396CF0]" />
            </div>

            <h2 className="mt-6 text-xl font-bold text-[#161C2D]">
              No Prescriptions Yet
            </h2>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
              Patient prescriptions will appear here once
              prescription management is implemented.
            </p>

            <div className="mt-7 flex flex-wrap justify-center gap-6 text-sm text-slate-500">
              <span className="flex items-center gap-2">
                <ClipboardList size={17} />
                Prescription History
              </span>

              <span className="flex items-center gap-2">
                <CalendarDays size={17} />
                Follow-up Tracking
              </span>
            </div>

          </div>

        </div>
      </div>
    </ProtectedRoute>
  );
}
