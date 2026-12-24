
export const dynamic = "force-dynamic";

import Breadcrumb from "@/components/Breadcrumb";
import DoctorsCard from "@/components/DoctorsCard";
import { fetchDoctors } from "@/lib/doctors/data";
import { Button } from "@heroui/react";
import { Filter, Search } from "lucide-react";

const DoctorsPage = async ({ searchParams }) => {
  const params = await searchParams;

  const search =
    typeof params?.search === "string" ? params.search : "";

  const specialization =
    typeof params?.specialization === "string"
      ? params.specialization
      : "";

  const sort =
    typeof params?.sort === "string" ? params.sort : "";

  const response = await fetchDoctors(search);

  const doctorList = Array.isArray(response)
    ? response
    : Array.isArray(response?.doctors)
      ? response.doctors
      : [];

  // Remove duplicate doctors
  const uniqueDoctors = Array.from(
    new Map(
      doctorList
        .filter((doctor) => doctor?._id)
        .map((doctor) => [doctor._id.toString(), doctor])
    ).values()
  );

  // Get available specializations
  const specializations = [
    ...new Set(
      uniqueDoctors
        .map((doctor) => doctor.specialization)
        .filter(Boolean)
    ),
  ].sort();

  // Apply specialization filter
  let filteredDoctors = uniqueDoctors;

  if (specialization) {
    filteredDoctors = filteredDoctors.filter(
      (doctor) =>
        doctor.specialization?.toLowerCase() ===
        specialization.toLowerCase()
    );
  }

  // Apply sorting
  if (sort === "fee-asc") {
    filteredDoctors.sort(
      (a, b) => Number(a.fee || 0) - Number(b.fee || 0)
    );
  } else if (sort === "fee-desc") {
    filteredDoctors.sort(
      (a, b) => Number(b.fee || 0) - Number(a.fee || 0)
    );
  } else if (sort === "experience") {
    filteredDoctors.sort(
      (a, b) =>
        Number(b.experience || 0) - Number(a.experience || 0)
    );
  }

  return (
    <div className="min-h-screen bg-[#F7FAF8] w-full overflow-x-hidden">
      <Breadcrumb title="Doctors" />

      <main className="max-w-7xl mx-auto px-4 py-16 w-full">
        <div className="mb-10">
          <h1 className="text-4xl md:text-5xl font-bold text-[#163B33]">
            Our Doctors
          </h1>

          <p className="text-gray-500 mt-3 text-base md:text-lg">
            Find the right doctor for your healthcare needs.
          </p>
        </div>

        <div className="bg-white border rounded-3xl p-6 shadow-sm mb-10 w-full">
          <form
            action="/doctors"
            method="GET"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
          >
            <div className="relative w-full">
              <Search className="absolute left-4 top-3.5 h-5 w-5 text-gray-400" />

              <input
                type="text"
                name="search"
                placeholder="Search doctor..."
                defaultValue={search}
                className="w-full border rounded-xl pl-12 pr-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 bg-gray-50 text-sm text-gray-700"
              />
            </div>

            <select
              name="specialization"
              defaultValue={specialization}
              className="border rounded-xl px-4 py-3 bg-gray-50 text-sm text-gray-700 outline-none"
            >
              <option value="">All Specializations</option>

              {specializations.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>

            <select
              name="sort"
              defaultValue={sort}
              className="border rounded-xl px-4 py-3 bg-gray-50 text-sm text-gray-700 outline-none"
            >
              <option value="">Default Sorting</option>
              <option value="fee-asc">Fee: Low to High</option>
              <option value="fee-desc">Fee: High to Low</option>
              <option value="experience">Most Experienced</option>
              </select>

            <Button
              type="submit"
              className="bg-[#396CF0] text-white font-medium py-3 rounded-xl hover:bg-[#2E5BDB] transition-colors"
              startContent={<Filter size={18} />}
            >
              Apply Filters
            </Button>
          </form>
        </div>

        <div className="mb-6 text-sm text-gray-500">
          Showing {filteredDoctors.length} doctor(s)
        </div>

        {filteredDoctors.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
            {filteredDoctors.map((doctor) => (
              <DoctorsCard
                key={doctor._id.toString()}
                doctor={doctor}
              />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-3xl border p-20 text-center w-full">
            <div className="text-6xl mb-4">🩺</div>

            <h2 className="text-2xl font-bold text-gray-700">
              No Doctors Found
            </h2>

            <p className="text-gray-500 mt-2">
              Try changing your search or filter criteria.
            </p>
          </div>
        )}
      </main>
    </div>
  );
};

export default DoctorsPage;
