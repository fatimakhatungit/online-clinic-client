
"use client";

import useSWR from "swr";
import { fetcher } from "@/lib/api";
import ProtectedRoute from "@/components/ProtectedRoute";
import Loading from "@/components/Loading";
import {
  UserRound,
  Mail,
  Stethoscope,
  GraduationCap,
  BriefcaseBusiness,
  Wallet,
  ShieldCheck,
} from "lucide-react";

export default function DoctorProfile() {
  const {
    data: userData,
    error: userError,
    isLoading: userLoading,
    mutate: mutateUser,
  } = useSWR("/auth/me", fetcher);

  const {
    data: doctorsData,
    error: doctorError,
    isLoading: doctorLoading,
    mutate: mutateDoctors,
  } = useSWR("/doctors", fetcher);

  const user = userData?.user || null;

  const doctors = Array.isArray(doctorsData)
    ? doctorsData
    : Array.isArray(doctorsData?.doctors)
      ? doctorsData.doctors
      : [];

  const doctor = doctors.find(
    (item) => item.email === user?.email
  );

  const loading = userLoading || doctorLoading;
  const error = userError || doctorError;

  const handleRetry = () => {
    mutateUser();
    mutateDoctors();
  };

  const profileItems = [
    {
      label: "Specialization",
      value: doctor?.specialization,
      icon: <Stethoscope size={20} />,
    },
    {
      label: "Qualification",
      value: doctor?.qualification,
      icon: <GraduationCap size={20} />,
    },
    {
      label: "Experience",
      value:
        doctor?.experience != null
          ? `${doctor.experience} years`
          : null,
      icon: <BriefcaseBusiness size={20} />,
    },
    {
      label: "Consultation Fee",
      value:
        doctor?.fee != null
          ? `৳${doctor.fee}`
          : null,
      icon: <Wallet size={20} />,
    },
  ];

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
          <div className="mb-8">
            <p className="text-sm font-semibold uppercase tracking-wider text-[#396CF0]">
              Doctor Portal
            </p>

            <h1 className="mt-2 text-3xl font-bold text-[#161C2D]">
              My Profile
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              View your account and professional information.
            </p>
          </div>

          {error ? (
            <div className="rounded-2xl border border-red-100 bg-white p-8 text-center">
              <h2 className="font-semibold text-red-600">
                Failed to load profile
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                Please check your connection and try again.
              </p>

              <button
                onClick={handleRetry}
                className="mt-4 rounded-lg bg-[#396CF0] px-5 py-2 text-sm font-semibold text-white hover:bg-[#2E5BDB]"
              >
                Try Again
              </button>
            </div>
          ) : !user ? (
            <div className="rounded-2xl border bg-white p-8 text-center">
              <h2 className="font-semibold text-slate-800">
                Profile Not Found
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                Please login again to access your profile.
              </p>
            </div>
          ) : (
            <>
              <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex flex-col items-center gap-5 sm:flex-row">
                  <div className="flex h-24 w-24 items-center justify-center rounded-full bg-blue-50 text-[#396CF0]">
                    <UserRound size={45} />
                  </div>

                  <div className="text-center sm:text-left">
                    <h2 className="text-2xl font-bold text-[#161C2D]">
                      Dr. {user.name || "Doctor"}
                    </h2>

                    <p className="mt-1 text-slate-500">
                      {user.email}
                    </p>

                    <span
                      className={`mt-3 inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold ${
                        user.status === "active"
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-red-50 text-red-600"
                      }`}
                    >
                      <ShieldCheck size={14} />
                      {user.status || "Unknown"}
                    </span>
                  </div>
                </div>

                <div className="mt-7 border-t border-slate-100 pt-6">
                  <h3 className="mb-4 text-lg font-bold text-[#161C2D]">
                    Account Information
                  </h3>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <InfoItem
                      icon={<UserRound size={19} />}
                      label="Full Name"
                      value={user.name}
                    />

                    <InfoItem
                      icon={<Mail size={19} />}
                      label="Email Address"
                      value={user.email}
                    />
                  </div>
                </div>
              </section>

              <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h3 className="mb-6 text-lg font-bold text-[#161C2D]">
                  Professional Information
                </h3>

                {!doctor ? (
                  <div className="rounded-xl bg-amber-50 p-5 text-sm text-amber-800">
                    Your doctor profile has not been created yet.
                    Please contact the administrator.
                  </div>
                ) : (
                  <div className="grid gap-6 sm:grid-cols-2">
                    {profileItems.map((item) => (
                      <InfoItem
                        key={item.label}
                        icon={item.icon}
                        label={item.label}
                        value={item.value}
                      />
                    ))}
                  </div>
                )}
              </section>
            </>
          )}
        </div>
      </div>
    </ProtectedRoute>
  );
}

function InfoItem({ icon, label, value }) {
  return (
    <div className="flex items-start gap-3">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#396CF0]">
        {icon}
      </div>

      <div>
        <p className="text-sm text-slate-500">{label}</p>
        <p className="mt-1 break-words font-semibold text-[#161C2D]">
          {value || "Not available"}
        </p>
      </div>
    </div>
  );
}
