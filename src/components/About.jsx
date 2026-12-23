"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Play, ArrowRight, X } from "lucide-react";

export default function AboutTreatments({
  imageSrc = "/assets/about-2.png",
  videoId = "yba7hPeTSjk",
  href = "/about",
}) {
  const [videoOpen, setVideoOpen] = useState(false);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-20 lg:mt-24">
      <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-12">
        <div className="lg:col-span-5">
          <div className="relative rounded-xl overflow-hidden">
            <Image
              src={imageSrc}
              alt="About Our Treatments"
              width={600}
              height={520}
              className="w-full h-auto object-cover"
            />
            <button
              type="button"
              onClick={() => setVideoOpen(true)}
              aria-label="Play treatment video"
              className="absolute inset-0 m-auto w-16 h-16 rounded-full bg-white text-[#396CF0] shadow-xl flex items-center justify-center hover:scale-105 transition-transform"
            >
              <Play className="w-6 h-6 fill-current ml-0.5" />
            </button>
          </div>
        </div>

        <div className="lg:col-span-7 lg:pl-6">
          <h2 className="text-3xl sm:text-[34px] font-bold tracking-tight text-[#161C2D]">
            About Our Treatments
          </h2>
          <p className="mt-5 text-[#64748B] leading-7">
            Great doctor if you need your family member to get effective
            immediate assistance, examination, emergency treatment or a simple
            consultation. Thank you.
          </p>
          <p className="mt-4 text-[#64748B] leading-7">
            The most well-known dummy text is the &apos;Lorem Ipsum&apos;, which
            is said to have originated in the 16th century. Lorem Ipsum is
            composed in a pseudo-Latin language which more or less corresponds
            to &apos;proper&apos; Latin. It contains a series of real Latin
            words.
          </p>
          <div className="mt-7">
            <Link
              href={href}
              className="inline-flex items-center gap-2 rounded-md bg-[#396CF0] hover:bg-[#2E5BDB] text-white px-6 py-3 text-sm font-semibold shadow-sm transition-colors"
            >
              Read More <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>

      {videoOpen && (
        <div
          className="fixed inset-0 z-[10000] bg-black/75 flex items-center justify-center p-4"
          onClick={() => setVideoOpen(false)}
        >
          <div
            className="relative w-full max-w-3xl aspect-video bg-black rounded-xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setVideoOpen(false)}
              aria-label="Close video"
              className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-white/90 text-[#161C2D] flex items-center justify-center hover:bg-white"
            >
              <X className="w-5 h-5" />
            </button>
            <iframe
              src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
              title="About Our Treatments"
              allow="autoplay; encrypted-media"
              allowFullScreen
              className="w-full h-full"
            />
          </div>
        </div>
      )}
    </div>
  );
}