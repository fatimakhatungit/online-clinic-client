"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight } from "lucide-react";

const Breadcrumb = ({
  title,
  subtitle = "Great doctor if you need your family member to get effective immediate assistance, emergency treatment or a simple consultation.",
  bgImage = "/assets/breadcumb-bg.jpg",
}) => {
  const pathname = usePathname();
  const pathSegments = pathname.split("/").filter(Boolean);

  const pageTitle =
    title ||
    pathSegments[pathSegments.length - 1]?.replace(/-/g, " ") ||
    "Page";

  return (
    <section
      className="relative flex min-h-[380px] sm:min-h-[430px] w-full items-center justify-center bg-cover bg-center pt-[100px] pb-[64px]"
      style={{ backgroundImage: `url('${bgImage}')` }}
    >
      {/* Doctris-style dark overlay */}
      <div className="absolute inset-0 bg-[#161C2D]/75" />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 text-center">
        <h1 className="text-3xl sm:text-4xl md:text-[42px] font-bold tracking-tight text-white capitalize">
          {pageTitle}
        </h1>

        {subtitle && (
          <p className="mx-auto mt-3.5 max-w-2xl text-sm sm:text-base leading-7 text-white/75">
            {subtitle}
          </p>
        )}

        {/* White Pill Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mt-6 inline-flex flex-wrap items-center justify-center gap-1.5 rounded-md bg-white px-4 py-2 text-[11px] font-bold uppercase tracking-wider shadow-[0_6px_20px_rgba(22,28,45,0.18)]"
        >
          <Link
            href="/"
            className="text-[#161C2D] transition hover:text-[#396CF0]"
          >
            OnlineClinic
          </Link>

          {pathSegments.length > 0 ? (
            pathSegments.map((segment, index) => {
              const href = "/" + pathSegments.slice(0, index + 1).join("/");
              const isLast = index === pathSegments.length - 1;
              const label =
                isLast && title ? title : segment.replace(/-/g, " ");

              return (
                <span key={href} className="inline-flex items-center gap-1.5">
                  <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
                  {isLast ? (
                    <span className="text-[#396CF0]">{label}</span>
                  ) : (
                    <Link
                      href={href}
                      className="text-[#161C2D] transition hover:text-[#396CF0]"
                    >
                      {label}
                    </Link>
                  )}
                </span>
              );
            })
          ) : (
            <span className="inline-flex items-center gap-1.5">
              <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
              <span className="text-[#396CF0]">{pageTitle}</span>
            </span>
          )}
        </nav>
      </div>
    </section>
  );
};

export default Breadcrumb;