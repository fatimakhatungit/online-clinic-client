
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Stethoscope,
  GraduationCap,
  BriefcaseMedical,
  CircleDollarSign,
  ArrowRight,
  UserRound,
} from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export default function FeaturedDoctors() {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const response = await fetch(`${API_URL}/doctors`);

        if (!response.ok) {
          throw new Error("Unable to load doctors.");
        }

        const data = await response.json();

        setDoctors(Array.isArray(data) ? data : data.doctors || []);
      } catch (err) {
        setError(err.message || "Something went wrong.");
      } finally {
        setLoading(false);
      }
    };

    fetchDoctors();
  }, []);

  return (
    <section className="bg-[#f8f9fc] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">

        {/* Section Heading */}
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="mb-3 inline-block rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-[#396cf0]">
            Our Medical Specialists
          </span>

          <h2 className="text-3xl font-bold text-[#161c2d] sm:text-4xl">
            Meet Our Expert Doctors
          </h2>

          <p className="mt-4 text-base leading-7 text-[#8492a6]">
            Find experienced and trusted doctors for your healthcare needs.
            Book your appointment and get quality medical care.
          </p>
        </div>

        {/* Loading */}
        {loading && (
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="animate-pulse overflow-hidden rounded-xl bg-white shadow-sm"
              >
                <div className="h-64 bg-slate-200" />
                <div className="space-y-3 p-6">
                  <div className="h-5 w-2/3 rounded bg-slate-200" />
                  <div className="h-4 w-1/2 rounded bg-slate-200" />
                  <div className="h-4 w-full rounded bg-slate-200" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <p className="text-center text-red-500">{error}</p>
        )}

        {/* Empty */}
        {!loading && !error && doctors.length === 0 && (
          <div className="rounded-xl bg-white py-16 text-center shadow-sm">
            <Stethoscope className="mx-auto mb-4 text-[#396cf0]" size={42} />
            <h3 className="text-xl font-semibold text-[#161c2d]">
              No Doctors Available
            </h3>
            <p className="mt-2 text-sm text-[#8492a6]">
              Our doctors will be listed here soon.
            </p>
          </div>
        )}

        {/* Doctor Cards */}
        {!loading && !error && doctors.length > 0 && (
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {doctors.slice(0, 4).map((doctor) => (
              <div
                key={doctor._id}
                className="group overflow-hidden rounded-xl border border-slate-100 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                {/* Doctor Image Placeholder */}
                <div className="relative flex h-64 items-center justify-center overflow-hidden bg-[#eef3ff]">
                  <div className="absolute inset-0 bg-gradient-to-b from-[#e5edff] to-[#f7f9ff]" />

                  <div className="relative flex h-36 w-36 items-center justify-center rounded-full border-8 border-white bg-white shadow-md">
                    <UserRound
                      size={76}
                      strokeWidth={1.2}
                      className="text-[#396cf0]"
                    />
                  </div>

                  <span className="absolute bottom-4 right-4 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-green-600 shadow-sm">
                    <span className="mr-1 inline-block h-2 w-2 rounded-full bg-green-500" />
                    Active
                  </span>
                </div>

                {/* Doctor Information */}
                <div className="p-6">
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#396cf0]">
                    {doctor.specialization || "Medical Specialist"}
                  </p>

                  <h3 className="text-xl font-bold text-[#161c2d] transition group-hover:text-[#396cf0]">
                    {doctor.name || "Doctor"}
                  </h3>

                  <div className="mt-4 space-y-3 border-b border-slate-100 pb-5">
                    <div className="flex items-start gap-3 text-sm text-[#8492a6]">
                      <GraduationCap
                        size={18}
                        className="shrink-0 text-[#396cf0]"
                      />
                      <span>
                        {doctor.qualification || "Qualification not available"}
                      </span>
                    </div>

                    <div className="flex items-center gap-3 text-sm text-[#8492a6]">
                      <BriefcaseMedical
                        size={17}
                        className="shrink-0 text-[#396cf0]"
                      />
                      <span>
                        {doctor.experience ?? 0} Years Experience
                      </span>
                    </div>

                    <div className="flex items-center gap-3 text-sm text-[#8492a6]">
                      <CircleDollarSign
                        size={17}
                        className="shrink-0 text-[#396cf0]"
                      />
                      <span>
                        Consultation Fee: ৳{doctor.fee ?? 0}
                      </span>
                    </div>
                  </div>

                  {/* View Profile */}
                  <Link
                    href={`/doctors/${doctor._id}`}
                    className="mt-5 flex items-center justify-between text-sm font-semibold text-[#396cf0] transition hover:text-[#244fc5]"
                  >
                    View Profile
                    <ArrowRight
                      size={18}
                      className="transition group-hover:translate-x-1"
                    />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* All Doctors Button */}
        {!loading && !error && doctors.length > 0 && (
          <div className="mt-12 text-center">
            <Link
              href="/doctors"
              className="inline-flex items-center gap-2 rounded-md bg-[#396cf0] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#2e5bdb]"
            >
              View All Doctors
              <ArrowRight size={17} />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
