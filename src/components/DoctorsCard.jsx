
import Image from "next/image";
import Link from "next/link";

export default function DoctorsCard({ doctor }) {
  return (
    <Link
      href={`/doctors/${doctor._id}`}
      className="group block h-full w-full"
    >
      <div className="flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">

        {/* Doctor Image */}
        <div className="relative h-64 w-full shrink-0 bg-slate-100">
          <div className="flex h-full items-center justify-center text-7xl">
            🩺
          </div>
        </div>

        {/* Doctor Information */}
        <div className="flex flex-grow flex-col justify-between gap-4 p-6">

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700">
                Available Doctor
              </span>

              <span className="text-sm font-semibold text-slate-500">
                {doctor.experience || 0} Years
              </span>
            </div>

            <h3 className="line-clamp-1 text-xl font-bold text-slate-900">
              {doctor.name}
            </h3>

            <p className="text-sm font-semibold text-blue-700">
              {doctor.specialization}
            </p>

            <p className="line-clamp-2 text-sm text-slate-500">
              {doctor.qualification || "Qualified Medical Professional"}
            </p>
          </div>

          <div className="mt-auto space-y-3 border-t border-slate-100 pt-4">

            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-500">
                Consultation Fee
              </span>

              <span className="text-lg font-bold text-blue-700">
                ৳{doctor.fee ?? 0}
              </span>
            </div>

            <div className="rounded-xl bg-blue-600 py-3 text-center font-semibold text-white transition group-hover:bg-blue-700">
              View Doctor Profile →
            </div>

          </div>
        </div>
      </div>
    </Link>
  );
}
