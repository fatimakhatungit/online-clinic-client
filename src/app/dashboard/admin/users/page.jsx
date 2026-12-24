
"use client";

import { useState } from "react";
import useSWR from "swr";
import toast from "react-hot-toast";
import { fetcher } from "@/lib/api";
import ProtectedRoute from "@/components/ProtectedRoute";

export default function AdminUsersPage() {
  const [search, setSearch] = useState("");
  const [role, setRole] = useState("");
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);

  const query = new URLSearchParams({
    page: String(page),
    limit: "10",
    ...(search && { search }),
    ...(role && { role }),
    ...(status && { status }),
  }).toString();

  const { data, error, isLoading, mutate } = useSWR(
    `/admin/users?${query}`,
    fetcher
  );

  const users = Array.isArray(data?.users) ? data.users : [];
  const pagination = data?.pagination || {};

  const updateUser = async (userId, body, successMessage) => {
    try {
      await fetcher(`/admin/users/${userId}/${body.role ? "role" : "status"}`, {
        method: "PATCH",
        body: JSON.stringify(body),
      });

      toast.success(successMessage);
      mutate();
    } catch (err) {
      toast.error(err.message || "Failed to update user");
    }
  };

  const handleRoleChange = async (user, newRole) => {
    if (!newRole || newRole === user.role) return;

    const confirmed = window.confirm(
      `Change ${user.name}'s role to ${newRole}?`
    );

    if (!confirmed) return;

    await updateUser(
      user._id,
      { role: newRole },
      "User role updated successfully"
    );
  };

  const handleStatusChange = async (user) => {
    const newStatus =
      user.status === "active" ? "blocked" : "active";

    const confirmed = window.confirm(
      `${newStatus === "blocked" ? "Block" : "Unblock"} ${user.name}?`
    );

    if (!confirmed) return;

    await updateUser(
      user._id,
      { status: newStatus },
      `User ${newStatus} successfully`
    );
  };

  return (
    <ProtectedRoute allowedRoles={["admin"]}>
      <div className="space-y-6 p-4 sm:p-6">
        <div className="rounded-2xl bg-[#132573] p-6 text-white sm:p-8">
          <h1 className="text-2xl font-bold sm:text-3xl">
            Manage Users
          </h1>
          <p className="mt-2 text-sm text-white/80">
            Manage registered patients, doctors and account access.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border bg-white p-5">
            <p className="text-sm text-slate-500">Total Users</p>
            <h2 className="mt-2 text-2xl font-bold">
              {pagination.totalUsers ?? "—"}
            </h2>
          </div>

          <div className="rounded-xl border bg-white p-5">
            <p className="text-sm text-slate-500">Current Page</p>
            <h2 className="mt-2 text-2xl font-bold">
              {pagination.currentPage ?? page}
            </h2>
          </div>

          <div className="rounded-xl border bg-white p-5">
            <p className="text-sm text-slate-500">Total Pages</p>
            <h2 className="mt-2 text-2xl font-bold">
              {pagination.totalPages ?? 0}
            </h2>
          </div>
        </div>

        <div className="grid gap-3 rounded-xl border bg-white p-4 sm:grid-cols-3">
          <input
            type="text"
            placeholder="Search name or email..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            className="rounded-lg border px-4 py-3 text-sm outline-none focus:border-blue-500"
          />

          <select
            value={role}
            onChange={(e) => {
              setRole(e.target.value);
              setPage(1);
            }}
            className="rounded-lg border px-4 py-3 text-sm"
          >
            <option value="">All Roles</option>
            <option value="patient">Patient</option>
            <option value="doctor">Doctor</option>
            <option value="admin">Admin</option>
          </select>

          <select
            value={status}
            onChange={(e) => {
              setStatus(e.target.value);
              setPage(1);
            }}
            className="rounded-lg border px-4 py-3 text-sm"
          >
            <option value="">All Statuses</option>
            <option value="active">Active</option>
            <option value="blocked">Blocked</option>
          </select>
        </div>

        {isLoading ? (
          <p className="py-8 text-center text-slate-500">
            Loading users...
          </p>
        ) : error ? (
          <div className="rounded-xl border bg-white p-8 text-center">
            <p className="mb-4 text-red-500">
              Failed to load users.
            </p>
            <button
              onClick={() => mutate()}
              className="rounded-lg bg-blue-600 px-5 py-2 text-white"
            >
              Try Again
            </button>
          </div>
        ) : (
          <div className="overflow-hidden rounded-xl border bg-white">
            <div className="border-b p-5">
              <h2 className="font-bold text-slate-800">
                User Registry
              </h2>
            </div>

            {users.length === 0 ? (
              <div className="p-8 text-center text-slate-500">
                No users found.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[850px] text-left text-sm">
                  <thead className="bg-slate-50 text-slate-600">
                    <tr>
                      <th className="p-4">Name</th>
                      <th className="p-4">Email</th>
                      <th className="p-4">Role</th>
                      <th className="p-4">Status</th>
                      <th className="p-4">Change Role</th>
                      <th className="p-4">Action</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y">
                    {users.map((user) => (
                      <tr key={user._id}>
                        <td className="p-4 font-medium text-slate-800">
                          {user.name || "N/A"}
                        </td>

                        <td className="p-4 text-slate-600">
                          {user.email || "N/A"}
                        </td>

                        <td className="p-4 capitalize">
                          {user.role}
                        </td>

                        <td className="p-4">
                          <span
                            className={`rounded-full px-3 py-1 text-xs font-medium ${
                              user.status === "active"
                                ? "bg-green-100 text-green-700"
                                : "bg-red-100 text-red-700"
                            }`}
                          >
                            {user.status || "Unknown"}
                          </span>
                        </td>

                        <td className="p-4">
                          {user.role === "admin" ? (
                            <span className="text-slate-400">
                              Protected
                            </span>
                          ) : (
                            <select
                              value={user.role}
                              onChange={(e) =>
                                handleRoleChange(user, e.target.value)
                              }
                              className="rounded-lg border px-3 py-2"
                            >
                              <option value="patient">Patient</option>
                              <option value="doctor">Doctor</option>
                            </select>
                          )}
                        </td>

                        <td className="p-4">
                          {user.role === "admin" ? (
                            <span className="text-slate-400">
                              Protected
                            </span>
                          ) : (
                            <button
                              onClick={() => handleStatusChange(user)}
                              className={`rounded-lg px-3 py-2 text-xs font-semibold text-white ${
                                user.status === "active"
                                  ? "bg-red-600 hover:bg-red-700"
                                  : "bg-green-600 hover:bg-green-700"
                              }`}
                            >
                              {user.status === "active"
                                ? "Block"
                                : "Unblock"}
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            <div className="flex items-center justify-between border-t p-4">
              <p className="text-sm text-slate-500">
                Page {pagination.currentPage ?? page} of{" "}
                {pagination.totalPages ?? 0}
              </p>

              <div className="flex gap-2">
                <button
                  disabled={page <= 1}
                  onClick={() => setPage((p) => p - 1)}
                  className="rounded-lg border px-4 py-2 text-sm disabled:opacity-40"
                >
                  Previous
                </button>

                <button
                  disabled={
                    page >= (pagination.totalPages || 1)
                  }
                  onClick={() => setPage((p) => p + 1)}
                  className="rounded-lg border px-4 py-2 text-sm disabled:opacity-40"
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </ProtectedRoute>
  );
}
