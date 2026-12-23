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
  Phone,
  Search,
  Settings,
} from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export function MainNavbar() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  // Scroll shadow effect (Doctris style)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Get Current User
  useEffect(() => {
    const getUser = async () => {
      if (!API_URL) {
        setLoading(false);
        return;
      }

      try {
        const res = await fetch(`${API_URL}/auth/me`, {
          credentials: "include",
        });

        if (!res.ok) {
          setUser(null);
          return;
        }

        const data = await res.json();
        setUser(data.user || null);
      } catch (error) {
        console.error("User fetch error:", error);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    getUser();
  }, []);

  const dashboardRoute =
    user?.role === "admin"
      ? "/admin"
      : user?.role === "doctor"
        ? "/doctor"
        : "/patient";

  const handleLogout = async () => {
    try {
      const res = await fetch(`${API_URL}/auth/logout`, {
        method: "POST",
        credentials: "include",
      });

      if (!res.ok) throw new Error("Logout failed");

      setUser(null);
      setMenuOpen(false);
      router.push("/");
      router.refresh();
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  const links = [
    { href: "/", label: "Home" },
    { href: "/doctors", label: "Doctors" },
    { href: "/about", label: "About Us" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <header
      className={`abulate top-0 left-0 right-0 z-[9999] w-full bg-white transition-all duration-300 ${
        scrolled
          ? "shadow-[0_4px_20px_rgba(22,28,45,0.08)] py-0"
          : "border-b border-slate-100 py-0"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-[74px] flex items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <Image
              src="/assets/logo.png"
              width={32}
              height={32}
              alt="Online Clinic"
              priority
              className="object-contain"
            />
            <span className="text-[#161C2D] text-[22px] font-bold tracking-tight">
              Online<span className="text-[#396CF0]">Clinic</span>
            </span>
          </Link>

          {/* Center Navigation (Doctris style) */}
          <nav className="hidden lg:flex items-center gap-8">
            {links.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-[13px] font-bold uppercase tracking-[0.06em] transition-colors ${
                    isActive
                      ? "text-[#396CF0]"
                      : "text-[#161C2D] hover:text-[#396CF0]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}

            
          </nav>

          {/* Right Circular Icons & Profile (Doctris style) */}
          <div className="hidden lg:flex items-center gap-2.5">
            <Link
              href="/doctors"
              aria-label="Search doctors"
              className="w-9 h-9 rounded-full bg-[#396CF0] hover:bg-[#2E5BDB] text-white flex items-center justify-center shadow-[0_3px_10px_rgba(57,108,240,0.3)] transition-colors"
            >
              <Search size={16} />
            </Link>

            {!loading && !user ? (
              <>
                <Link
                  href="/login"
                  className="ml-1 px-4 py-2 text-[13px] font-bold uppercase tracking-wide text-[#161C2D] hover:text-[#396CF0] transition-colors"
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  className="inline-flex items-center justify-center rounded-md bg-[#396CF0] hover:bg-[#2E5BDB] text-white px-4 py-2 text-[13px] font-semibold shadow-[0_3px_10px_rgba(57,108,240,0.3)] transition-colors"
                >
                  Register
                </Link>
              </>
            ) : user ? (
              <>
                <Link
                  href="/profile"
                  aria-label="Account settings"
                  className="w-9 h-9 rounded-full bg-[#396CF0] hover:bg-[#2E5BDB] text-white flex items-center justify-center shadow-[0_3px_10px_rgba(57,108,240,0.3)] transition-colors"
                >
                  <Settings size={16} />
                </Link>

                <div className="relative group ml-1">
                  <button
                    type="button"
                    className="flex items-center gap-1.5 rounded-full focus:outline-none"
                  >
                    <div className="w-9 h-9 rounded-full bg-[#EAF0FF] text-[#396CF0] border-2 border-white shadow-sm flex items-center justify-center font-bold text-sm">
                      {user.name?.charAt(0)?.toUpperCase() || "U"}
                    </div>
                    <ChevronDown size={14} className="text-[#8492A6]" />
                  </button>

                  <div className="absolute right-0 top-full hidden group-hover:block group-focus-within:block w-52 pt-3">
                    <div className="bg-white rounded-lg shadow-[0_10px_30px_rgba(22,28,45,0.12)] border border-slate-100 py-2">
                      <div className="px-4 py-2 border-b border-slate-100">
                        <p className="text-sm font-semibold text-[#161C2D] truncate">
                          {user.name}
                        </p>
                        <p className="text-xs text-[#8492A6] truncate">
                          {user.email}
                        </p>
                      </div>

                      <Link
                        href={dashboardRoute}
                        className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-[#334155] hover:bg-[#F4F7FE] hover:text-[#396CF0]"
                      >
                        <LayoutDashboard size={15} />
                        Dashboard
                      </Link>

                      <Link
                        href="/profile"
                        className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-[#334155] hover:bg-[#F4F7FE] hover:text-[#396CF0]"
                      >
                        <User size={15} />
                        My Profile
                      </Link>

                      <button
                        type="button"
                        onClick={handleLogout}
                        className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-red-500 hover:bg-red-50"
                      >
                        <LogOut size={15} />
                        Logout
                      </button>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <div className="w-24 h-9 rounded-full bg-slate-100 animate-pulse" />
            )}
          </div>

          {/* Mobile Toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden w-10 h-10 flex items-center justify-center rounded-md bg-[#F1F5FF] text-[#396CF0]"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-white shadow-xl border-t border-slate-100">
          {user && (
            <div className="px-5 py-4 bg-[#F8F9FC] border-b border-slate-100">
              <p className="font-semibold text-[#161C2D]">{user.name}</p>
              <p className="text-xs text-[#64748B]">{user.email}</p>
            </div>
          )}

          <nav className="p-4 space-y-1">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={`block px-4 py-2.5 rounded-md text-sm font-semibold uppercase tracking-wide ${
                  pathname === link.href
                    ? "bg-[#F1F5FF] text-[#396CF0]"
                    : "text-[#334155] hover:bg-[#F4F7FE] hover:text-[#396CF0]"
                }`}
              >
                {link.label}
              </Link>
            ))}

            <Link
              href="/emergency"
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-2 px-4 py-2.5 text-sm font-semibold uppercase tracking-wide text-red-500"
            >
              <Phone size={15} />
              Emergency
            </Link>

            {user && (
              <>
                <Link
                  href={dashboardRoute}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-2 px-4 py-2.5 text-sm text-[#396CF0] font-semibold bg-[#F1F5FF] rounded-md"
                >
                  <LayoutDashboard size={15} />
                  Dashboard
                </Link>

                <Link
                  href="/profile"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-2 px-4 py-2.5 text-sm text-[#334155]"
                >
                  <User size={15} />
                  My Profile
                </Link>
              </>
            )}
          </nav>

          <div className="p-4 border-t border-slate-100">
            {!loading && !user ? (
              <div className="grid grid-cols-2 gap-3">
                <Link
                  href="/login"
                  onClick={() => setMenuOpen(false)}
                  className="text-center py-2.5 border border-[#396CF0] text-[#396CF0] rounded-md text-sm font-semibold"
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  onClick={() => setMenuOpen(false)}
                  className="text-center py-2.5 bg-[#396CF0] text-white rounded-md text-sm font-semibold"
                >
                  Register
                </Link>
              </div>
            ) : user ? (
              <button
                type="button"
                onClick={handleLogout}
                className="w-full py-2.5 bg-red-50 text-red-500 rounded-md text-sm font-semibold flex items-center justify-center gap-2"
              >
                <LogOut size={15} />
                Logout
              </button>
            ) : null}
          </div>
        </div>
      )}
    </header>
  );
}