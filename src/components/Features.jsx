import Link from "next/link";
import {
  Eye,
  Brain,
  Stethoscope,
  Pill,
  Microscope,
  Activity,
  HeartHandshake,
  Network,
  ArrowRight,
} from "lucide-react";

const departments = [
  {
    title: "Eye Care",
    desc: "There is now an abundance of readable dummy texts required purely to fill a space.",
    href: "/departments",
    icon: Eye,
  },
  {
    title: "Psychotherapy",
    desc: "There is now an abundance of readable dummy texts required purely to fill a space.",
    href: "/departments",
    icon: Brain,
  },
  {
    title: "Primary Care",
    desc: "There is now an abundance of readable dummy texts required purely to fill a space.",
    href: "/departments",
    icon: Stethoscope,
  },
  {
    title: "Dental Care",
    desc: "There is now an abundance of readable dummy texts required purely to fill a space.",
    href: "/departments",
    icon: Pill,
  },
  {
    title: "Orthopedic",
    desc: "There is now an abundance of readable dummy texts required purely to fill a space.",
    href: "/departments",
    icon: Microscope,
  },
  {
    title: "Cardiology",
    desc: "There is now an abundance of readable dummy texts required purely to fill a space.",
    href: "/departments",
    icon: Activity,
  },
  {
    title: "Gynecology",
    desc: "There is now an abundance of readable dummy texts required purely to fill a space.",
    href: "/departments",
    icon: HeartHandshake,
  },
  {
    title: "Neurology",
    desc: "There is now an abundance of readable dummy texts required purely to fill a space.",
    href: "/departments",
    icon: Network,
  },
];

export default function DepartmentsSection() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8 mt-24">
      <div className="max-w-2xl mx-auto text-center">
        <span className="inline-block rounded-full bg-[#396CF0]/10 text-[#396CF0] px-4 py-1 text-xs font-semibold uppercase tracking-wider">
          Departments
        </span>
        <h2 className="mt-3 text-3xl sm:text-[34px] font-bold tracking-tight text-[#161C2D]">
          Our Medical Services
        </h2>
        <p className="mt-3 text-[#64748B] leading-7">
          Great doctor if you need your family member to get effective immediate
          assistance, emergency treatment or a simple consultation.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {departments.map((dept) => {
          const Icon = dept.icon;
          return (
            <div
              key={dept.title}
              className="group rounded-xl p-2 transition-colors"
            >
              <div className="w-14 h-14 rounded-lg bg-[#396CF0]/10 text-[#396CF0] group-hover:bg-[#396CF0] group-hover:text-white flex items-center justify-center transition-colors">
                <Icon className="w-6 h-6" />
              </div>
              <Link
                href={dept.href}
                className="mt-5 block text-lg font-bold text-[#161C2D] group-hover:text-[#396CF0] transition-colors"
              >
                {dept.title}
              </Link>
              <p className="mt-2.5 text-sm leading-6 text-[#64748B]">
                {dept.desc}
              </p>
              <Link
                href={dept.href}
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#396CF0] hover:text-[#2E5BDB]"
              >
                Read More <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}