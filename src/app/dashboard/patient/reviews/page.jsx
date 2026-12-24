
"use client";

import Link from "next/link";
import { Button } from "@heroui/react";
import { MessageSquareText, Star } from "lucide-react";

export default function ReviewsPage() {
  // Review API is not implemented in the backend yet.
  const reviews = [];

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="mb-8">
          <p className="text-sm font-semibold text-[#396CF0]">
            PATIENT DASHBOARD
          </p>

          <h1 className="mt-2 text-3xl font-bold text-[#161C2D]">
            My Reviews
          </h1>

          <p className="mt-2 text-slate-500">
            View and manage your feedback about doctors.
          </p>
        </div>

        {/* Reviews */}
        <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">

          <div className="mb-6">
            <h2 className="text-xl font-bold text-[#161C2D]">
              Review History
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Your submitted doctor reviews will appear here.
            </p>
          </div>

          {reviews.length === 0 ? (
            <div className="rounded-xl bg-slate-50 px-5 py-16 text-center">

              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-blue-50">
                <MessageSquareText
                  size={30}
                  className="text-[#396CF0]"
                />
              </div>

              <h3 className="mt-5 text-xl font-bold text-[#161C2D]">
                No Reviews Yet
              </h3>

              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
                You haven't submitted any doctor reviews yet.
                Your feedback will help other patients make
                better healthcare decisions.
              </p>

              <div className="mt-5 flex items-center justify-center gap-1 text-amber-400">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={18}
                    fill="currentColor"
                  />
                ))}
              </div>

              <Link href="/doctors">
                <Button className="mt-6 bg-[#396CF0] font-semibold text-white">
                  Explore Doctors
                </Button>
              </Link>

            </div>
          ) : (
            <div className="space-y-4">
              {reviews.map((review) => (
                <div
                  key={review._id}
                  className="rounded-xl border border-slate-100 p-5"
                >
                  <h3 className="font-bold text-[#161C2D]">
                    {review.doctorName}
                  </h3>

                  <p className="mt-2 text-sm text-slate-600">
                    {review.reviewText}
                  </p>
                </div>
              ))}
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
