
"use client";

import useSWR from "swr";
import toast from "react-hot-toast";
import { fetcher } from "@/lib/api";
import ProtectedRoute from "@/components/ProtectedRoute";

export default function AdminDoctorsPage() {
  const { data, error, isLoading, mutate } = useSWR(
    "/doctors",
    fetcher
  );

  const doctors = Array.isArray(data)
    ? data
    : Array.isArray(data?.doctors)
      ? data.doctors
      : [];

  const handleStatusChange = async (doctor) => {
    const newStatus =
      doctor.status === "active" ? "inactive" : "active";

    const confirmed = window.confirm(
      `Are you sure you want to ${newStatus === "active" ? "activate" : "deactivate"} this doctor?`
    );

    if (!confirmed) return;

    try {
      await fetcher(`/doctors/${doctor._id}`, {
        method: "PATCH",
        body: JSON.stringify({
          status: newStatus,
        }),
      });

      toast.success(`Doctor ${newStatus} successfully`);
      mutate();
    } catch (err) {
      toast.error(err.message || "Failed to update doctor status");
    }
  };

  return (
    <ProtectedRoute allowedRoles={["admin"]}>
      <div className="space-y-6 p-4 sm:p-6">
        <div className="rounded-2xl bg-[#132573] p-6 text-white sm:p-8">
          <h1 className="text-2xl font-bold sm:text-3xl">
            Doctor Management
          </h1>
          <p className="mt-2 text-sm text-white/80">
            Manage registered doctors and their account status.
          </p>
        </div>

        {isLoading ? (
          <p className="py-8 text-center text-slate-500">
            Loading doctors...
          </p>
        ) : error ? (
          <div className="rounded-xl border bg-white p-6 text-center">
            <p className="mb-4 text-red-500">
              Failed to load doctors.
            </p>
            <button
              onClick={() => mutate()}
              className="rounded-lg bg-blue-600 px-5 py-2 text-white"
            >
              Try Again
            </button>
          </div>
        ) : (
          <>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-xl border bg-white p-5">
                <p className="text-sm text-slate-500">
                  Total Doctors
                </p>
                <h2 className="mt-2 text-3xl font-bold">
                  {doctors.length}
                </h2>
              </div>

              <div className="rounded-xl border bg-white p-5">
                <p className="text-sm text-slate-500">
                  Active Doctors
                </p>
                <h2 className="mt-2 text-3xl font-bold text-green-600">
                  {doctors.filter((d) => d.status === "active").length}
                </h2>
              </div>

              <div className="rounded-xl border bg-white p-5">
                <p className="text-sm text-slate-500">
                  Inactive Doctors
                </p>
                <h2 className="mt-2 text-3xl font-bold text-orange-500">
                  {doctors.filter((d) => d.status !== "active").length}
                </h2>
              </div>
            </div>

            <div className="overflow-hidden rounded-xl border bg-white">
              <div className="border-b p-5">
                <h2 className="text-lg font-bold text-slate-800">
                  Doctor Registry
                </h2>
              </div>

              {doctors.length === 0 ? (
                <div className="p-8 text-center text-slate-500">
                  No doctors found.
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[700px] text-left text-sm">
                    <thead className="bg-slate-50 text-slate-600">
                      <tr>
                        <th className="p-4">Doctor</th>
                        <th className="p-4">Specialization</th>
                        <th className="p-4">Qualification</th>
                        <th className="p-4">Experience</th>
                        <th className="p-4">Status</th>
                        <th className="p-4">Action</th>
                      </tr>
                    </thead>

                    <tbody className="divide-y">
                      {doctors.map((doctor) => (
                        <tr key={doctor._id}>
                          <td className="p-4">
                            <p className="font-semibold text-slate-800">
                              {doctor.name || "N/A"}
                            </p>
                            <p className="text-xs text-slate-500">
                              {doctor.email || "N/A"}
                            </p>
                          </td>

                          <td className="p-4">
                            {doctor.specialization || "N/A"}
                          </td>

                          <td className="p-4">
                            {doctor.qualification || "N/A"}
                          </td>

                          <td className="p-4">
                            {doctor.experience ?? 0} Years
                          </td>

                          <td className="p-4">
                            <span
                              className={`rounded-full px-3 py-1 text-xs font-medium ${
                                doctor.status === "active"
                                  ? "bg-green-100 text-green-700"
                                  : "bg-orange-100 text-orange-700"
                              }`}
                            >
                              {doctor.status || "inactive"}
                            </span>
                          </td>

                          <td className="p-4">
                            <button
                              onClick={() => handleStatusChange(doctor)}
                              className={`rounded-lg px-4 py-2 text-xs font-semibold text-white ${
                                doctor.status === "active"
                                  ? "bg-red-600 hover:bg-red-700"
                                  : "bg-green-600 hover:bg-green-700"
                              }`}
                            >
                              {doctor.status === "active"
                                ? "Deactivate"
                                : "Activate"}
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </ProtectedRoute>
  );
}
