
"use client";

import Link from "next/link";
import Image from "next/image";
import {
  ChevronRight,
  Mail,
  Phone,
} from "lucide-react";

const companyLinks = [
  { href: "/about", label: "About us" },
  { href: "/doctors", label: "Our Doctors" },
  { href: "/contact", label: "Contact us" },
  { href: "/login", label: "Login" },
];

const departmentLinks = [
  { href: "/doctors", label: "Cardiology" },
  { href: "/doctors", label: "Neurology" },
  { href: "/doctors", label: "Dental Care" },
  { href: "/doctors", label: "Eye Care" },
  { href: "/doctors", label: "Orthopedic" },
  { href: "/doctors", label: "Gynecology" },
];

export default function Footer() {
  return (
    <footer className="bg-[#202942] text-[#ADB5BD]">
      <div className="mx-auto max-w-7xl px-4 pt-16 pb-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">

          {/* Brand */}
          <div className="space-y-5 lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              

              <span className="text-xl font-bold tracking-tight text-white">
                Online<span className="text-[#396CF0]">Clinic</span>
              </span>
            </Link>

            <p className="max-w-sm text-sm leading-7 text-[#ADB5BD]">
              Your health, our priority. Find trusted doctors, book
              appointments online, and manage your healthcare with ease.
            </p>
          </div>

          {/* Company */}
          <div className="lg:col-span-2">
            <h3 className="mb-5 text-base font-semibold text-white">
              Company
            </h3>

            <ul className="space-y-3 text-sm">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="inline-flex items-center gap-1.5 transition hover:text-white"
                  >
                    <ChevronRight className="h-3.5 w-3.5" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Departments */}
          <div className="lg:col-span-2">
            <h3 className="mb-5 text-base font-semibold text-white">
              Departments
            </h3>

            <ul className="space-y-3 text-sm">
              {departmentLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="inline-flex items-center gap-1.5 transition hover:text-white"
                  >
                    <ChevronRight className="h-3.5 w-3.5" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-4">
            <h3 className="mb-5 text-base font-semibold text-white">
              Contact us
            </h3>

            <ul className="space-y-4 text-sm">
              <li>
                <a
                  href="mailto:support@onlineclinic.com"
                  className="inline-flex items-center gap-2.5 transition hover:text-white"
                >
                  <Mail className="h-4 w-4 shrink-0" />
                  support@onlineclinic.com
                </a>
              </li>

              <li>
                <a
                  href="tel:+8801000000000"
                  className="inline-flex items-center gap-2.5 transition hover:text-white"
                >
                  <Phone className="h-4 w-4 shrink-0" />
                  +880 1000-000000
                </a>
              </li>
            </ul>

           
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-6 text-sm sm:flex-row sm:px-6 lg:px-8">
          <p>
            © {new Date().getFullYear()} Online Clinic. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-5">
            <Link href="/terms" className="transition hover:text-white">
              Terms
            </Link>

            <Link href="/privacy" className="transition hover:text-white">
              Privacy
            </Link>

            <Link href="/about" className="transition hover:text-white">
              About
            </Link>

            <Link href="/contact" className="transition hover:text-white">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
