
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter, usePathname } from "next/navigation";
import {
  Menu,
  X,
  User,
  LogOut,
  LayoutDashboard,
  ChevronDown,
  Search,
  Settings,
} from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export function MainNavbar() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const router = useRouter();
  const pathname = usePathname();

  // Role-based dashboard route
  const dashboardRoute =
    user?.role === "admin"
      ? "/dashboard/admin"
      : user?.role === "doctor"
        ? "/dashboard/doctor"
        : "/dashboard/patient";

  // Role-based profile route
  const profileRoute =
    user?.role === "admin"
      ? "/dashboard/admin/profile"
      : user?.role === "doctor"
        ? "/dashboard/doctor/profile"
        : "/dashboard/patient/profile";

  // Public navigation links
  const links = [
    { href: "/", label: "Home" },
    { href: "/doctors", label: "Doctors" },
    { href: "/contact", label: "Contact" },
  ];

  // Scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Fetch current user
  useEffect(() => {
    let active = true;

    const getUser = async () => {
      if (!API_URL) {
        setLoading(false);
        return;
      }

      setLoading(true);

      try {
        const res = await fetch(`${API_URL}/auth/me`, {
          credentials: "include",
          cache: "no-store",
        });

        if (!res.ok) {
          if (active) setUser(null);
          return;
        }

        const data = await res.json();

        if (active) {
          setUser(data.user || null);
        }
      } catch (error) {
        console.error("User fetch error:", error);

        if (active) setUser(null);
      } finally {
        if (active) setLoading(false);
      }
    };

    getUser();

    return () => {
      active = false;
    };
  }, [pathname]);

  // Logout
  const handleLogout = async () => {
    if (!API_URL || loggingOut) return;

    setLoggingOut(true);

    try {
      const res = await fetch(`${API_URL}/auth/logout`, {
        method: "POST",
        credentials: "include",
      });

      if (!res.ok) {
        throw new Error("Logout failed");
      }

      setUser(null);
      setMenuOpen(false);

      router.push("/");
      router.refresh();
    } catch (error) {
      console.error("Logout error:", error);
      alert("Logout failed. Please try again.");
    } finally {
      setLoggingOut(false);
    }
  };

  // Active link
  const isActive = (href) => {
    if (href === "/") return pathname === "/";

    return pathname === href || pathname.startsWith(`${href}/`);
  };

  // Close mobile menu
  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className={`sticky top-0 left-0 z-[9999] w-full bg-white transition-all duration-300 ${
        scrolled
          ? "shadow-[0_4px_20px_rgba(22,28,45,0.08)]"
          : "border-b border-slate-100"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-[74px] items-center justify-between gap-4">

          {/* Logo */}
          <Link
            href="/"
            onClick={closeMenu}
            className="flex shrink-0 items-center gap-2"
          >
            <Image
              src="/assets/logo.png"
              width={32}
              height={32}
              alt="Online Clinic"
              priority
              className="object-contain"
            />

            <span className="text-[22px] font-bold tracking-tight text-[#161C2D]">
              Online<span className="text-[#396CF0]">Clinic</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-8 lg:flex">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-[13px] font-bold uppercase tracking-[0.06em] transition-colors ${
                  isActive(link.href)
                    ? "text-[#396CF0]"
                    : "text-[#161C2D] hover:text-[#396CF0]"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden items-center gap-3 lg:flex">

            <Link
              href="/doctors"
              aria-label="Search doctors"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#396CF0] text-white shadow-sm transition hover:bg-[#2E5BDB]"
            >
              <Search size={16} />
            </Link>

            {loading ? (
              <div className="h-9 w-24 animate-pulse rounded-full bg-slate-100" />
            ) : !user ? (
              <>
                <Link
                  href="/login"
                  className="ml-1 px-4 py-2 text-[13px] font-bold uppercase tracking-wide text-[#161C2D] transition hover:text-[#396CF0]"
                >
                  Login
                </Link>

                <Link
                  href="/register"
                  className="inline-flex items-center justify-center rounded-md bg-[#396CF0] px-4 py-2 text-[13px] font-semibold text-white shadow-sm transition hover:bg-[#2E5BDB]"
                >
                  Register
                </Link>
              </>
            ) : (
              <>
                <Link
                  href={profileRoute}
                  aria-label="My profile"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-[#396CF0] text-white shadow-sm transition hover:bg-[#2E5BDB]"
                >
                  <Settings size={16} />
                </Link>

                <div className="group relative ml-1">
                  <button
                    type="button"
                    className="flex items-center gap-2 rounded-full focus:outline-none"
                    aria-label="Open account menu"
                  >
                    <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-[#EAF0FF] text-sm font-bold text-[#396CF0] shadow-sm">
                      {user.name?.charAt(0)?.toUpperCase() || "U"}
                    </div>

                    <ChevronDown size={14} className="text-[#8492A6]" />
                  </button>

                  <div className="absolute right-0 top-full hidden w-56 pt-3 group-hover:block group-focus-within:block">
                    <div className="rounded-lg border border-slate-100 bg-white py-2 shadow-[0_10px_30px_rgba(22,28,45,0.12)]">

                      <div className="border-b border-slate-100 px-4 py-3">
                        <p className="truncate text-sm font-semibold text-[#161C2D]">
                          {user.name}
                        </p>

                        <p className="truncate text-xs text-[#8492A6]">
                          {user.email}
                        </p>

                        <p className="mt-1 text-xs capitalize text-[#396CF0]">
                          {user.role}
                        </p>
                      </div>

                      <Link
                        href={dashboardRoute}
                        className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-[#334155] transition hover:bg-[#F4F7FE] hover:text-[#396CF0]"
                      >
                        <LayoutDashboard size={15} />
                        Dashboard
                      </Link>

                      <Link
                        href={profileRoute}
                        className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-[#334155] transition hover:bg-[#F4F7FE] hover:text-[#396CF0]"
                      >
                        <User size={15} />
                        My Profile
                      </Link>

                      <button
                        type="button"
                        onClick={handleLogout}
                        disabled={loggingOut}
                        className="flex w-full items-center gap-2.5 px-4 py-2.5 text-left text-sm text-red-500 transition hover:bg-red-50 disabled:opacity-50"
                      >
                        <LogOut size={15} />
                        {loggingOut ? "Logging out..." : "Logout"}
                      </button>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Mobile Toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="flex h-10 w-10 items-center justify-center rounded-md bg-[#F1F5FF] text-[#396CF0] lg:hidden"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="absolute left-0 top-full z-[9999] w-full border-t border-slate-100 bg-white shadow-xl lg:hidden">

          {user && (
            <div className="border-b border-slate-100 bg-[#F8F9FC] px-5 py-4">
              <p className="font-semibold text-[#161C2D]">
                {user.name}
              </p>

              <p className="text-xs text-[#64748B]">
                {user.email}
              </p>

              <p className="mt-1 text-xs capitalize text-[#396CF0]">
                {user.role}
              </p>
            </div>
          )}

          <nav className="space-y-1 p-4">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className={`block rounded-md px-4 py-2.5 text-sm font-semibold uppercase tracking-wide transition ${
                  isActive(link.href)
                    ? "bg-[#F1F5FF] text-[#396CF0]"
                    : "text-[#334155] hover:bg-[#F4F7FE] hover:text-[#396CF0]"
                }`}
              >
                {link.label}
              </Link>
            ))}

            <Link
              href="/doctors"
              onClick={closeMenu}
              className="flex items-center gap-2 rounded-md px-4 py-2.5 text-sm font-semibold text-[#334155] hover:bg-[#F4F7FE]"
            >
              <Search size={16} />
              Find a Doctor
            </Link>

            {user && (
              <>
                <Link
                  href={dashboardRoute}
                  onClick={closeMenu}
                  className="flex items-center gap-2 rounded-md bg-[#F1F5FF] px-4 py-2.5 text-sm font-semibold text-[#396CF0]"
                >
                  <LayoutDashboard size={16} />
                  Dashboard
                </Link>

                <Link
                  href={profileRoute}
                  onClick={closeMenu}
                  className="flex items-center gap-2 rounded-md px-4 py-2.5 text-sm font-semibold text-[#334155] hover:bg-[#F4F7FE]"
                >
                  <User size={16} />
                  My Profile
                </Link>
              </>
            )}
          </nav>

          <div className="border-t border-slate-100 p-4">
            {loading ? (
              <div className="h-10 animate-pulse rounded-md bg-slate-100" />
            ) : user ? (
              <button
                type="button"
                onClick={handleLogout}
                disabled={loggingOut}
                className="flex w-full items-center justify-center gap-2 rounded-md bg-red-50 py-2.5 text-sm font-semibold text-red-500 disabled:opacity-50"
              >
                <LogOut size={15} />
                {loggingOut ? "Logging out..." : "Logout"}
              </button>
            ) : (
              <div className="grid grid-cols-2 gap-3">
                <Link
                  href="/login"
                  onClick={closeMenu}
                  className="rounded-md border border-[#396CF0] py-2.5 text-center text-sm font-semibold text-[#396CF0]"
                >
                  Login
                </Link>

                <Link
                  href="/register"
                  onClick={closeMenu}
                  className="rounded-md bg-[#396CF0] py-2.5 text-center text-sm font-semibold text-white"
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
