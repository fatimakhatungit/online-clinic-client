"use client";

import { useState } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { Star } from "lucide-react";

import "swiper/css";
import "swiper/css/pagination";

const testimonials = [
  {
    name: "Jill Webb",
    role: "Designer",
    image: "/assets/testi_1_1.png",
    text: "It seems that only fragments of the original text remain in the Lorem Ipsum texts used today. One may speculate that over the course of time certain letters were added or deleted at various positions within the text.",
    rating: 5,
  },
  {
    name: "Dr. Sarah Johnson",
    role: "Cardiologist",
    image: "/assets/testi_1_2.png",
    text: "MediCare Connect made booking appointments simple and stress-free. Highly recommended for families seeking quick consultations.",
    rating: 5,
  },
  {
    name: "Alexa Milton",
    role: "Physiotherapist",
    image: "/assets/testi_1_1.png",
    text: "Very smooth experience. Doctors are professional, schedules are clear, and the platform is easy to use.",
    rating: 5,
  },
  {
    name: "Dr. Raj Patel",
    role: "Neurologist",
    image: "/assets/testi_1_1.png",
    text: "Excellent platform for managing patient appointments and follow-ups. Everything stays well organized.",
    rating: 4,
  },
];

export default function TestimonialSection() {
  const [swiperInstance, setSwiperInstance] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="bg-white pt-24 py-24 overflow-hidden">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Centered Header (Doctris style) */}
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-[#161C2D] sm:text-[34px]">
            Patients Says
          </h2>
          <p className="mt-3 text-sm leading-7 text-[#64748B] sm:text-base">
            Great doctor if you need your family member to get effective
            immediate assistance, emergency treatment or a simple consultation.
          </p>
        </div>

        {/* Slider */}
        <Swiper
          modules={[Autoplay, Pagination]}
          slidesPerView={1}
          loop
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          onSwiper={setSwiperInstance}
          onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
          className="pb-4"
        >
          {testimonials.map((item, idx) => (
            <SwiperSlide key={idx}>
              <div className="mx-auto max-w-2xl text-center px-2">
                {/* Quote */}
                <blockquote className="text-sm italic leading-7 text-[#64748B] sm:text-base">
                  &ldquo; {item.text} &rdquo;
                </blockquote>

                {/* Circular Avatar */}
                <div className="mt-7 flex justify-center">
                  <div className="relative h-16 w-16 overflow-hidden rounded-full border-2 border-white shadow-[0_6px_18px_rgba(22,28,45,0.14)] bg-slate-100">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="64px"
                      className="object-cover object-top"
                    />
                  </div>
                </div>

                {/* Stars */}
                <div className="mt-4 flex items-center justify-center gap-1 text-amber-400">
                  {Array.from({ length: 5 }).map((_, starIdx) => (
                    <Star
                      key={starIdx}
                      size={15}
                      className={
                        starIdx < item.rating
                          ? "fill-amber-400 text-amber-400"
                          : "text-slate-300"
                      }
                    />
                  ))}
                </div>

                {/* Author */}
                <p className="mt-2.5 text-sm font-medium text-[#64748B]">
                  <span className="font-semibold text-[#396CF0]">
                    - {item.name}
                  </span>{" "}
                  {item.role}
                </p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Pagination Dots */}
        <div className="mt-7 flex items-center justify-center gap-2.5">
          {testimonials.map((item, idx) => {
            const isActive = activeIndex === idx;
            return (
              <button
                key={item.name + idx}
                type="button"
                aria-label={`Go to testimonial ${idx + 1}`}
                onClick={() => swiperInstance?.slideToLoop(idx)}
                className={`h-2.5 rounded-full transition-all ${
                  isActive
                    ? "w-2.5 bg-[#396CF0]"
                    : "w-2.5 bg-[#396CF0]/25 hover:bg-[#396CF0]/50"
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}