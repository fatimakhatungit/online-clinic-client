
import Breadcrumb from "@/components/Breadcrumb";
import DoctorBooking from "@/components/DoctorBooking";
import {
  History,
  CircleDollarSign,
  Star,
  GraduationCap,
} from "lucide-react";
import Link from "next/link";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

async function fetchSingleDoctor(id) {
  try {
    const res = await fetch(`${API_URL}/doctors/${id}`, {
      cache: "no-store",
    });

    if (!res.ok) return null;

    const data = await res.json();
    return data.doctor || data.data || data;
  } catch (error) {
    console.error("Doctor fetch error:", error);
    return null;
  }
}

async function fetchWeeklySchedule() {
  try {
    const res = await fetch(`${API_URL}/doctors/schedule/weekly`, {
      cache: "no-store",
    });

    if (!res.ok) return null;

    const data = await res.json();
    return data.doctors || [];
  } catch (error) {
    console.error("Schedule fetch error:", error);
    return null;
  }
}

export default async function DoctorDetailsPage({ params }) {
  const { id } = await params;

  const [doctor, doctorsSchedule] = await Promise.all([
    fetchSingleDoctor(id),
    fetchWeeklySchedule(),
  ]);

  if (!doctor || !doctor._id) {
    return <NotFound />;
  }

  const schedule = doctorsSchedule?.find(
    (item) => String(item.doctorId) === String(doctor._id)
  );

  const doctorName = doctor.name || "Doctor";

  return (
    <div className="min-h-screen bg-slate-50">
      <Breadcrumb title={doctorName} />

      <main className="mx-auto max-w-7xl px-4 py-16">
        <div className="grid gap-8 lg:grid-cols-3">

          {/* Doctor Information */}
          <div className="space-y-8 lg:col-span-2">

            <div className="rounded-3xl border bg-white p-8 shadow-sm">
              <div className="flex flex-col gap-6 sm:flex-row">

                <div className="flex h-44 w-44 shrink-0 items-center justify-center rounded-3xl bg-blue-50 text-7xl">
                  🩺
                </div>

                <div className="flex-1">
                  <span className="mb-3 inline-block rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-700">
                    {doctor.specialization || "Medical Specialist"}
                  </span>

                  <h1 className="text-3xl font-bold text-slate-900">
                    {doctorName}
                  </h1>

                  <p className="mt-3 text-slate-600">
                    {doctor.qualification || "Qualified Medical Professional"}
                  </p>

                  <p className="mt-3 text-sm text-slate-500">
                    {doctor.description ||
                      `${doctorName} is a medical professional specializing in ${doctor.specialization || "healthcare"}.`}
                  </p>
                </div>

              </div>
            </div>

            {/* Doctor Statistics */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">

              <div className="rounded-2xl border bg-white p-5">
                <Star className="mb-3 text-yellow-500" />
                <h4 className="text-xl font-bold">N/A</h4>
                <p className="text-sm text-slate-500">Rating</p>
              </div>

              <div className="rounded-2xl border bg-white p-5">
                <History className="mb-3 text-green-600" />
                <h4 className="text-xl font-bold">
                  {doctor.experience || 0} Years
                </h4>
                <p className="text-sm text-slate-500">Experience</p>
              </div>

              <div className="rounded-2xl border bg-white p-5">
                <CircleDollarSign className="mb-3 text-blue-600" />
                <h4 className="text-xl font-bold">
                  ৳{doctor.fee ?? 0}
                </h4>
                <p className="text-sm text-slate-500">
                  Consultation Fee
                </p>
              </div>

            </div>

            {/* About Doctor */}
            <div className="rounded-3xl border bg-white p-8 shadow-sm">
              <div className="mb-4 flex items-center gap-3">
                <GraduationCap className="text-blue-600" />
                <h2 className="text-2xl font-bold">
                  About Doctor
                </h2>
              </div>

              <p className="leading-8 text-slate-600">
                {doctor.description ||
                  `${doctorName} is a ${doctor.specialization || "medical"} specialist with ${doctor.experience || 0} years of experience. The doctor is committed to providing quality healthcare services.`}
              </p>

              <p className="mt-4 text-slate-600">
                <strong>Qualification:</strong>{" "}
                {doctor.qualification || "Not provided"}
              </p>
            </div>

          </div>

          {/* Booking Section */}
          <div>
            <DoctorBooking
              doctor={doctor}
              schedule={schedule}
            />
          </div>

        </div>
      </main>
    </div>
  );
}

function NotFound() {
  return (
    <div className="flex min-h-[80vh] items-center justify-center">
      <div className="text-center">
        <div className="mb-6 text-8xl">🩺</div>

        <h1 className="text-4xl font-bold">
          Doctor Not Found
        </h1>

        <p className="mt-3 text-slate-500">
          The doctor profile you are looking for does not exist.
        </p>

        <Link
          href="/doctors"
          className="mt-6 inline-block rounded-xl bg-blue-600 px-6 py-3 text-white"
        >
          Browse Doctors
        </Link>
      </div>
    </div>
  );
}
