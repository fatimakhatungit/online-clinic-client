"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@heroui/react";
import toast from "react-hot-toast";
import { motion } from "framer-motion";
import { ShieldCheck, Stethoscope, HeartPulse, CalendarCheck } from "lucide-react";

const TIME_SLOTS = [
  "09:00 AM",
  "11:00 AM",
  "02:00 PM",
  "04:00 PM",
];

const INITIAL_FORM = {
  name: "",
  email: "",
  appointmentDate: "",
  appointmentTime: "",
  symptoms: "",
  agree: false,
};

export default function AppointmentBooking() {
  const [form, setForm] = useState(INITIAL_FORM);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !form.name.trim() ||
      !form.email.trim() ||
      !form.appointmentDate ||
      !form.appointmentTime
    ) {
      toast.error("Please fill all required fields");
      return;
    }

    if (!form.agree) {
      toast.error("Please accept Terms & Privacy Policy");
      return;
    }

    toast.success("Appointment Request Submitted");
    setForm(INITIAL_FORM);
  };

  const features = [
    {
      icon: ShieldCheck,
      title: "100% Safe & Trusted",
      desc: "We ensure secure healthcare services with verified doctors.",
    },
    {
      icon: Stethoscope,
      title: "Specialist Doctors",
      desc: "Get treatment from experienced specialist physicians.",
    },
    {
      icon: HeartPulse,
      title: "24/7 Care Support",
      desc: "Emergency medical support available all the time.",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-[#F8F9FC] py-24 lg:py-28">
      {/* Subtle Doctris-style decorative glows */}
      <div className="pointer-events-none absolute -top-28 -left-28 h-80 w-80 rounded-full bg-[#396CF0]/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-28 -right-28 h-80 w-80 rounded-full bg-[#396CF0]/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* LEFT SIDE */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6"
          >
            <span className="inline-block rounded-full bg-[#396CF0]/10 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-[#396CF0]">
              Appointment
            </span>

            <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-[#161C2D] sm:text-4xl lg:text-[42px]">
              Get Amazing Treatment From Our Specialist Doctors
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-7 text-[#64748B] sm:text-base">
              Book a consultation online in seconds and get timely care from
              trusted physicians across multiple departments.
            </p>

            <div className="mt-8 space-y-5">
              {features.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="flex items-start gap-4 rounded-xl border border-slate-200/70 bg-white p-4 shadow-[0_6px_20px_rgba(22,28,45,0.04)]"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#396CF0]/10 text-[#396CF0]">
                      <Icon className="h-6 w-6" />
                    </div>

                    <div>
                      <h3 className="text-base font-bold text-[#161C2D]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm leading-6 text-[#64748B]">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* RIGHT SIDE FORM */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6"
          >
            <div className="rounded-2xl border border-slate-200/80 bg-white p-7 shadow-[0_16px_45px_rgba(22,28,45,0.08)] sm:p-10">
              <div className="mb-6 flex items-center justify-between gap-4 border-b border-slate-100 pb-5">
                <div>
                  <h3 className="text-2xl font-bold text-[#161C2D]">
                    Make an Appointment
                  </h3>
                  <p className="mt-1 text-sm text-[#64748B]">
                    Fill out your details to request a visit slot.
                  </p>
                </div>
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#396CF0]/10 text-[#396CF0]">
                  <CalendarCheck className="h-5 w-5" />
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#161C2D]">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    value={form.name}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-[#161C2D] placeholder:text-[#8492A6] transition focus:border-[#396CF0] focus:outline-none focus:ring-4 focus:ring-[#396CF0]/15"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#161C2D]">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    placeholder="Email Address"
                    value={form.email}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-[#161C2D] placeholder:text-[#8492A6] transition focus:border-[#396CF0] focus:outline-none focus:ring-4 focus:ring-[#396CF0]/15"
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#161C2D]">
                      Date *
                    </label>
                    <input
                      type="date"
                      name="appointmentDate"
                      value={form.appointmentDate}
                      onChange={handleChange}
                      className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-[#161C2D] transition focus:border-[#396CF0] focus:outline-none focus:ring-4 focus:ring-[#396CF0]/15"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#161C2D]">
                      Time Slot *
                    </label>
                    <select
                      name="appointmentTime"
                      value={form.appointmentTime}
                      onChange={handleChange}
                      className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-[#161C2D] transition focus:border-[#396CF0] focus:outline-none focus:ring-4 focus:ring-[#396CF0]/15"
                    >
                      <option value="">Select Time</option>
                      {TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#161C2D]">
                    Symptoms / Notes
                  </label>
                  <textarea
                    rows={4}
                    name="symptoms"
                    placeholder="Write Message"
                    value={form.symptoms}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-[#161C2D] placeholder:text-[#8492A6] transition focus:border-[#396CF0] focus:outline-none focus:ring-4 focus:ring-[#396CF0]/15"
                  />
                </div>

                <label className="flex cursor-pointer items-center gap-2.5 pt-1 text-sm text-[#64748B]">
                  <input
                    type="checkbox"
                    name="agree"
                    checked={form.agree}
                    onChange={handleChange}
                    className="h-4 w-4 rounded border-slate-300 text-[#396CF0] focus:ring-[#396CF0]"
                  />
                  <span>
                    I agree to{" "}
                    <Link
                      href="/terms"
                      className="font-medium text-[#396CF0] hover:underline"
                    >
                      Terms
                    </Link>{" "}
                    &amp;{" "}
                    <Link
                      href="/privacy"
                      className="font-medium text-[#396CF0] hover:underline"
                    >
                      Privacy Policy
                    </Link>
                  </span>
                </label>

                <Button
                  type="submit"
                  className="mt-2 h-12 w-full rounded-lg bg-[#396CF0] text-sm font-semibold text-white shadow-[0_6px_18px_rgba(57,108,240,0.3)] transition hover:bg-[#2E5BDB]"
                >
                  Book An Appointment
                </Button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}