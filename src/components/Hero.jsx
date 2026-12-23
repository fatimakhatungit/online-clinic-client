import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative flex min-h-[calc(100vh-78px)] w-full items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/assets/hero_bg_1.jpg"
          alt="Online Clinic healthcare"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      {/* Dark Overlay */}
      <div className="absolute inset-0 z-10 bg-[#161C2D]/60" />

      {/* Hero Content */}
      <div className="relative z-20 mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="max-w-[650px]">
         

          <h1 className="mb-6 text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-[64px]">
            Meet The
            <br />
            Best Doctor
          </h1>

          <p className="max-w-[540px] text-base leading-8 text-white/75 sm:text-lg">
            Find trusted doctors for your healthcare needs. Book appointments
            online, get expert medical advice, and receive quality care with
            ease.
          </p>

          <div className="mt-8 pt-2">
            <Link
              href="/doctors"
              className="inline-flex items-center rounded-md bg-[#396CF0] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#2E5BDB]"
            >
              Make Appointment
            </Link>

            <p className="mt-4 text-sm text-white/60">
              T&amp;C apply. Please read{" "}
              <Link
                href="/terms"
                className="text-white/80 underline underline-offset-4 hover:text-white"
              >
                Terms and Conditions →
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}