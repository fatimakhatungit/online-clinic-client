
"use client";

import Link from "next/link";
import { Button } from "@heroui/react";
import { Heart, Stethoscope } from "lucide-react";

export default function FavoritesPage() {
  const doctors = [];

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="mb-8">
          <p className="text-sm font-semibold text-[#396CF0]">
            PATIENT DASHBOARD
          </p>

          <h1 className="mt-2 text-3xl font-bold text-[#161C2D]">
            Favorite Doctors
          </h1>

          <p className="mt-2 text-slate-500">
            Keep your preferred doctors in one place.
          </p>
        </div>

        {/* Favorites */}
        {doctors.length === 0 ? (
          <div className="rounded-2xl border border-slate-100 bg-white px-5 py-16 text-center shadow-sm">

            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-blue-50">
              <Heart
                size={30}
                className="text-[#396CF0]"
              />
            </div>

            <h2 className="mt-5 text-xl font-bold text-[#161C2D]">
              No Favorite Doctors Yet
            </h2>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
              You haven't added any doctors to your favorites yet.
              Browse our doctors and find the right healthcare
              professional for you.
            </p>

            <Link href="/doctors">
              <Button className="mt-6 bg-[#396CF0] font-semibold text-white">
                <Stethoscope size={18} />
                Explore Doctors
              </Button>
            </Link>

          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {doctors.map((doctor) => (
              <div
                key={doctor._id}
                className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm"
              >
                <h3 className="font-bold text-[#161C2D]">
                  {doctor.name}
                </h3>

                <p className="mt-1 text-sm text-slate-500">
                  {doctor.specialization}
                </p>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}
