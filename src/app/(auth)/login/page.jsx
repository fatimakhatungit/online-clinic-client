
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import {
  Card,
  Button,
  Input,
  Label,
} from "@heroui/react";

import { At, ShieldKeyhole } from "@gravity-ui/icons";
import Breadcrumb from "@/components/Breadcrumb";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // EMAIL AND PASSWORD LOGIN
  const handleLogin = async (e) => {
    e.preventDefault();

    setError("");

    if (!email.trim() || !password) {
      setError("Email and password are required");
      return;
    }

    if (!API_URL) {
      setError("API URL is not configured");
      return;
    }

    setLoading(true);

    try {
      // Step 1: Express Login
      const loginRes = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          email: email.trim().toLowerCase(),
          password,
        }),
      });

      const loginData = await loginRes.json();

      if (!loginRes.ok || !loginData.success) {
        throw new Error(loginData.message || "Login failed");
      }

      // Step 2: Get Current User
      const userRes = await fetch(`${API_URL}/auth/me`, {
        method: "GET",
        credentials: "include",
      });

      const userData = await userRes.json();

      if (!userRes.ok || !userData.success || !userData.user) {
        throw new Error(
          userData.message || "Unable to verify user"
        );
      }

      const user = userData.user;

      // Step 3: Role Based Redirect
      if (user.role === "admin") {
        router.replace("/dashboard/admin");
      } else if (user.role === "doctor") {
        router.replace("/dashboard/doctor");
      } else if (user.role === "patient") {
        router.replace("/dashboard/patient");
      } else {
        throw new Error("Invalid user role");
      }

    } catch (err) {
      console.error("Login Error:", err);
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  // GOOGLE LOGIN - TEMPORARILY DISABLED
  const handleGoogle = () => {
    setError(
      "Google login will be available after Google authentication setup."
    );
  };

  return (
    <div>
      <Breadcrumb />

      <div className="min-h-screen flex items-center justify-center bg-[#f5f7f9] px-4">
        <Card className="w-full max-w-md p-8 rounded-2xl shadow-lg border">

          {/* HEADER */}
          <div className="text-center mb-6">
            <h1 className="text-2xl font-bold">
              Access Secure Portal
            </h1>

            <p className="text-sm text-gray-500 mt-1">
              Synchronize schedules, pay, and manage healthcare
            </p>
          </div>

          {/* FORM */}
          <form onSubmit={handleLogin} className="space-y-5">

            {/* EMAIL */}
            <div>
              <Label>Email Address</Label>

              <div className="flex items-center border rounded-xl px-3 py-2 bg-white">
                <At size={16} className="text-gray-400" />

                <Input
                  type="email"
                  placeholder="khadija@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="border-0 outline-none w-full"
                />
              </div>
            </div>

            {/* PASSWORD */}
            <div>
              <Label>Secure Passkey</Label>

              <div className="flex items-center border rounded-xl px-3 py-2 bg-white">
                <ShieldKeyhole size={16} className="text-gray-400" />

                <Input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="border-0 outline-none w-full"
                />
              </div>
            </div>

            {/* ERROR */}
            {error && (
              <p className="text-sm text-red-500">
                {error}
              </p>
            )}

            {/* LOGIN BUTTON */}
            <Button
              type="submit"
              isLoading={loading}
              isDisabled={loading}
              className="w-full bg-[#132573] text-white font-semibold rounded-xl h-12"
            >
              Authorize Sign In
            </Button>
          </form>

          {/* DIVIDER */}
          <div className="flex items-center my-6">
            <div className="flex-1 border-t"></div>

            <span className="px-3 text-xs text-gray-400">
              OR GOOGLE SSO
            </span>

            <div className="flex-1 border-t"></div>
          </div>

          {/* GOOGLE LOGIN */}
          <Button
            onClick={handleGoogle}
            variant="bordered"
            className="w-full h-12 rounded-xl"
            isDisabled={loading}
          >
            <img
              src="https://www.google.com/favicon.ico"
              alt="Google"
              className="w-5 h-5"
            />

            <span className="ml-2">
              Authorize with Google
            </span>
          </Button>

          {/* FOOTER */}
          <p className="text-center text-sm mt-5">
            Do not have a healthcare profile?{" "}
            <a
              href="/register"
              className="text-[#132573] font-semibold"
            >
              Create personal account
            </a>
          </p>

        </Card>
      </div>
    </div>
  );
}
