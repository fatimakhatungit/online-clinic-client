
"use client";

import { useState } from "react";
import { Button, Input } from "@heroui/react";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
} from "lucide-react";
import Breadcrumb from "@/components/Breadcrumb";
import { fetcher } from "@/lib/api";

const initialForm = {
  name: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
};

export default function ContactPage() {
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
    setSuccess("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const data = await fetcher("/contact", {
        method: "POST",
        body: JSON.stringify(form),
      });

      setSuccess(data.message || "Your message has been submitted successfully.");
      setForm(initialForm);
    } catch (err) {
      setError(
        err.message || "Unable to send your message. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen">
      <Breadcrumb title="Contact Us" />

      <section className="relative overflow-hidden bg-gradient-to-b from-white to-slate-50 py-20 md:py-24">
        {/* Background decoration */}
        <div className="absolute -left-24 -top-24 h-80 w-80 rounded-full bg-blue-200/30 blur-3xl" />
        <div className="absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-sky-200/30 blur-3xl" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-14 text-center">
            <span className="text-sm font-semibold uppercase tracking-wider text-[#396CF0]">
              Contact Us
            </span>

            <h1 className="mt-3 text-4xl font-extrabold text-[#161C2D] md:text-5xl">
              Get in Touch with Us
            </h1>

            <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-600">
              Have questions about appointments, doctors, or healthcare
              services? Our support team is ready to help you.
            </p>
          </div>

          <div className="grid items-start gap-8 lg:grid-cols-2 lg:gap-10">
            {/* Contact Form */}
            <div className="rounded-[28px] border border-slate-100 bg-white p-6 shadow-xl sm:p-10">
              <h2 className="text-2xl font-bold text-[#161C2D]">
                Send a Message
              </h2>

              <p className="mb-8 mt-2 text-sm text-slate-500">
                Fill out the form and our team will get back to you.
              </p>

              {success && (
                <div className="mb-5 flex items-start gap-3 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
                  <p>{success}</p>
                </div>
              )}

              {error && (
                <div className="mb-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid gap-4 sm:grid-cols-2">
                  <Input
                    name="name"
                    label="Full Name"
                    placeholder="Enter your full name"
                    variant="bordered"
                    value={form.name}
                    onChange={handleChange}
                    isRequired
                    maxLength={100}
                  />

                  <Input
                    name="email"
                    type="email"
                    label="Email Address"
                    placeholder="example@email.com"
                    variant="bordered"
                    value={form.email}
                    onChange={handleChange}
                    isRequired
                    maxLength={150}
                  />
                </div>

                <Input
                  name="phone"
                  type="tel"
                  label="Phone Number"
                  placeholder="+8801XXXXXXXXX"
                  variant="bordered"
                  value={form.phone}
                  onChange={handleChange}
                  maxLength={20}
                />

                <Input
                  name="subject"
                  label="Subject"
                  placeholder="What is your inquiry about?"
                  variant="bordered"
                  value={form.subject}
                  onChange={handleChange}
                  isRequired
                  maxLength={150}
                />

                <div>
                  <label
                    htmlFor="message"
                    className="mb-2 block text-sm font-medium text-slate-700"
                  >
                    Message <span className="text-red-500">*</span>
                  </label>

                  <textarea
                    id="message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Write your message here..."
                    rows={5}
                    maxLength={2000}
                    required
                    className="w-full resize-y rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-[#396CF0] focus:ring-2 focus:ring-[#396CF0]/20"
                  />

                  <p className="mt-1 text-right text-xs text-slate-400">
                    {form.message.length}/2000
                  </p>
                </div>

                <Button
                  type="submit"
                  isLoading={loading}
                  isDisabled={loading}
                  className="h-12 w-full bg-[#396CF0] font-semibold text-white shadow-md transition hover:bg-[#2E5BDB]"
                  startContent={!loading && <Send size={18} />}
                >
                  {loading ? "Sending Message..." : "Send Message"}
                </Button>
              </form>
            </div>

            {/* Contact Information */}
            <div className="space-y-6">
              <div className="rounded-[28px] border border-slate-100 bg-white p-6 shadow-xl sm:p-10">
                <h2 className="mb-8 text-2xl font-bold text-[#161C2D]">
                  Need Immediate Help?
                </h2>

                <div className="space-y-8">
                  {/* Phone */}
                  <div className="flex items-start gap-4">
                    <div className="rounded-2xl bg-blue-50 p-3">
                      <Phone className="h-6 w-6 text-[#396CF0]" />
                    </div>

                    <div>
                      <h3 className="font-semibold text-slate-900">
                        Emergency Hotline
                      </h3>
                      <p className="mt-1 text-slate-600">999</p>
                      <p className="text-sm text-slate-500">
                        Bangladesh National Emergency Service
                      </p>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex items-start gap-4">
                    <div className="rounded-2xl bg-blue-50 p-3">
                      <Mail className="h-6 w-6 text-[#396CF0]" />
                    </div>

                    <div>
                      <h3 className="font-semibold text-slate-900">
                        Email Support
                      </h3>
                      <p className="mt-1 text-slate-600">
                        Online Clinic Support
                      </p>
                    </div>
                  </div>

                  {/* Address */}
                  <div className="flex items-start gap-4">
                    <div className="rounded-2xl bg-blue-50 p-3">
                      <MapPin className="h-6 w-6 text-[#396CF0]" />
                    </div>

                    <div>
                      <h3 className="font-semibold text-slate-900">
                        Location
                      </h3>
                      <p className="mt-1 text-slate-600">
                        Bangladesh
                      </p>
                    </div>
                  </div>

                  {/* Hours */}
                  <div className="flex items-start gap-4">
                    <div className="rounded-2xl bg-blue-50 p-3">
                      <Clock className="h-6 w-6 text-[#396CF0]" />
                    </div>

                    <div>
                      <h3 className="font-semibold text-slate-900">
                        Support Hours
                      </h3>
                      <p className="mt-1 text-slate-600">
                        Saturday – Thursday
                      </p>
                      <p className="text-sm text-slate-500">
                        8:00 AM – 10:00 PM
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Map */}
              <div className="overflow-hidden rounded-[28px] border border-slate-100 shadow-xl">
                <iframe
                  title="Bangladesh Map"
                  src="https://maps.google.com/maps?q=Bangladesh&t=&z=6&ie=UTF8&iwloc=&output=embed"
                  className="h-[320px] w-full"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
