"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { GoogleLogin } from "@react-oauth/google";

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

  const redirectUser = (user) => {
    if (user.role === "admin") {
      router.replace("/dashboard/admin");
    } else if (user.role === "doctor") {
      router.replace("/dashboard/doctor");
    } else if (user.role === "patient") {
      router.replace("/dashboard/patient");
    } else {
      throw new Error("Invalid user role");
    }
  };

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

      const userRes = await fetch(`${API_URL}/auth/me`, {
        credentials: "include",
      });

      const userData = await userRes.json();

      if (!userRes.ok || !userData.success || !userData.user) {
        throw new Error(userData.message || "Unable to verify user");
      }

      redirectUser(userData.user);
    } catch (err) {
      console.error("Login Error:", err);
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  // GOOGLE LOGIN
  const handleGoogleSuccess = async (credentialResponse) => {
    setError("");
    setLoading(true);

    try {
      if (!API_URL) {
        throw new Error("API URL is not configured");
      }

      if (!credentialResponse?.credential) {
        throw new Error("Google authentication failed");
      }

      const response = await fetch(`${API_URL}/auth/google`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          credential: credentialResponse.credential,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Google login failed");
      }

      // Verify session using backend cookie
      const userRes = await fetch(`${API_URL}/auth/me`, {
        credentials: "include",
      });

      const userData = await userRes.json();

      if (!userRes.ok || !userData.success || !userData.user) {
        throw new Error(userData.message || "Unable to verify Google user");
      }

      redirectUser(userData.user);
    } catch (err) {
      console.error("Google Login Error:", err);
      setError(err.message || "Google login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Breadcrumb />

      <div className="min-h-screen flex items-center justify-center bg-[#f5f7f9] px-4">
        <Card className="w-full max-w-md p-8 rounded-2xl shadow-lg border">
          <div className="text-center mb-6">
            <h1 className="text-2xl font-bold">
              Access Secure Portal
            </h1>

            <p className="text-sm text-gray-500 mt-1">
              Synchronize schedules, pay, and manage healthcare
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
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
                  disabled={loading}
                />
              </div>
            </div>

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
                  disabled={loading}
                />
              </div>
            </div>

            {error && (
              <p className="text-sm text-red-500">
                {error}
              </p>
            )}

            <Button
              type="submit"
              isLoading={loading}
              isDisabled={loading}
              className="w-full bg-[#132573] text-white font-semibold rounded-xl h-12"
            >
              Authorize Sign In
            </Button>
          </form>

          <div className="flex items-center my-6">
            <div className="flex-1 border-t" />
            <span className="px-3 text-xs text-gray-400">
              OR GOOGLE SSO
            </span>
            <div className="flex-1 border-t" />
          </div>

          <div className="flex justify-center">
            <GoogleLogin
              onSuccess={handleGoogleSuccess}
              onError={() => {
                setError("Google authentication failed. Please try again.");
              }}
              useOneTap={false}
              theme="outline"
              size="large"
              shape="rectangular"
              text="continue_with"
              width="320"
            />
          </div>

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
