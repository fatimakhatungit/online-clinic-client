"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  CalendarDays,
  Clock,
  Heart,
  MessageCircle,
  ChevronRight,
} from "lucide-react";

const initialBlogs = [
  {
    id: 1,
    title: "You can easily connect to doctor and make a treatment",
    image: "/assets/01.jpg",
    date: "20th November, 2020",
    readTime: "5 min read",
    likes: 33,
    comments: 8,
    href: "/blog/1",
  },
  {
    id: 2,
    title: "Lockdowns lead to fewer people seeking medical care",
    image: "/assets/02.jpg",
    date: "20th November, 2020",
    readTime: "5 min read",
    likes: 33,
    comments: 8,
    href: "/blog/2",
  },
  {
    id: 3,
    title: "Emergency medicine research course for the doctors",
    image: "/assets/03.jpg",
    date: "20th November, 2020",
    readTime: "5 min read",
    likes: 33,
    comments: 8,
    href: "/blog/3",
  },
];

export default function LatestBlogs() {
  const [likedIds, setLikedIds] = useState({});

  const toggleLike = (id) => {
    setLikedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="inline-block rounded-full bg-[#396CF0]/10 px-4 py-1 text-xs font-semibold text-[#396CF0]">
            Read News
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#161C2D] sm:text-[34px]">
            Latest News &amp; Blogs
          </h2>
          <p className="mt-3 text-sm leading-7 text-[#64748B] sm:text-base">
            Great doctor if you need your family member to get effective
            immediate assistance, emergency treatment or a simple consultation.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {initialBlogs.map((post) => {
            const isLiked = !!likedIds[post.id];
            const likeCount = post.likes + (isLiked ? 1 : 0);

            return (
              <article
                key={post.id}
                className="group overflow-hidden rounded-xl border border-slate-100 bg-white shadow-[0_8px_28px_rgba(22,28,45,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_14px_36px_rgba(22,28,45,0.1)]"
              >
                <Link href={post.href} className="block relative h-56 overflow-hidden bg-slate-100">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                </Link>

                <div className="p-6">
                  <div className="mb-3 flex flex-wrap items-center gap-4 text-xs text-[#64748B]">
                    <span className="inline-flex items-center gap-1.5">
                      <CalendarDays className="h-3.5 w-3.5 text-[#161C2D]" />
                      {post.date}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-[#161C2D]" />
                      {post.readTime}
                    </span>
                  </div>

                  <Link
                    href={post.href}
                    className="block text-lg font-semibold leading-snug text-[#161C2D] transition-colors group-hover:text-[#396CF0]"
                  >
                    {post.title}
                  </Link>

                  <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-xs">
                    <div className="flex items-center gap-4 text-[#64748B]">
                      <button
                        type="button"
                        onClick={() => toggleLike(post.id)}
                        className={`inline-flex items-center gap-1 transition-colors ${
                          isLiked ? "text-rose-500 font-semibold" : "hover:text-rose-500"
                        }`}
                      >
                        <Heart
                          className={`h-4 w-4 ${isLiked ? "fill-rose-500" : ""}`}
                        />
                        {String(likeCount).padStart(2, "0")}
                      </button>

                      <Link
                        href={`${post.href}#comments`}
                        className="inline-flex items-center gap-1 hover:text-[#396CF0]"
                      >
                        <MessageCircle className="h-4 w-4" />
                        {String(post.comments).padStart(2, "0")}
                      </Link>
                    </div>

                    <Link
                      href={post.href}
                      className="inline-flex items-center gap-0.5 font-semibold text-[#396CF0] hover:text-[#2E5BDB]"
                    >
                      Read More
                      <ChevronRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}