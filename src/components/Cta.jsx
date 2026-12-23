import Link from "next/link";
import { HeartPulse, ClipboardList, Clock, ArrowRight } from "lucide-react";

const openingHours = [
  { day: "Monday - Friday", time: "8.00 - 20.00" },
  { day: "Saturday", time: "8.00 - 18.00" },
  { day: "Sunday", time: "8.00 - 14.00" },
];

export default function FeatureCards() {
  return (
    <div className="relative z-30 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 -mt-16 sm:-mt-20">
      <div className="grid grid-cols-1 md:grid-cols-3 rounded-xl overflow-hidden shadow-[0_14px_40px_rgba(22,28,45,0.12)] border border-slate-100">
        {/* Card 1: Emergency Cases */}
        <div className="bg-[#F8F9FC] p-7 sm:p-8 flex flex-col justify-between">
          <div>
            <HeartPulse className="w-9 h-9 text-[#396CF0] mb-4" />
            <h3 className="text-lg font-bold text-[#161C2D]">
              Emergency Cases
            </h3>
            <p className="mt-2.5 text-sm leading-6 text-[#64748B]">
              This is required when, for example, the is not yet available. Dummy
              text is also known as &apos;fill text&apos;.
            </p>
          </div>
          <Link
            href="/departments"
            className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#396CF0] hover:text-[#2E5BDB]"
          >
            Read More <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Card 2: Doctors Timetable */}
        <div className="bg-white p-7 sm:p-8 flex flex-col justify-between border-y md:border-y-0 md:border-x border-slate-100">
          <div>
            <ClipboardList className="w-9 h-9 text-[#396CF0] mb-4" />
            <h3 className="text-lg font-bold text-[#161C2D]">
              Doctors Timetable
            </h3>
            <p className="mt-2.5 text-sm leading-6 text-[#64748B]">
              This is required when, for example, the is not yet available. Dummy
              text is also known as &apos;fill text&apos;.
            </p>
          </div>
          <Link
            href="/departments"
            className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#396CF0] hover:text-[#2E5BDB]"
          >
            Read More <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Card 3: Opening Hours */}
        <div className="bg-[#F8F9FC] p-7 sm:p-8 flex flex-col justify-between">
          <div>
            <Clock className="w-9 h-9 text-[#396CF0] mb-4" />
            <h3 className="text-lg font-bold text-[#161C2D]">Opening Hours</h3>
            <ul className="mt-3 space-y-2 text-sm">
              {openingHours.map((item) => (
                <li
                  key={item.day}
                  className="flex items-center justify-between gap-4"
                >
                  <span className="text-[#64748B]">{item.day}</span>
                  <span className="font-medium text-[#396CF0]">{item.time}</span>
                </li>
              ))}
            </ul>
          </div>
          <Link
            href="/departments"
            className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#396CF0] hover:text-[#2E5BDB]"
          >
            Read More <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}