"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff } from "lucide-react";
import toast from "react-hot-toast";
import { apiFetch } from "../../../lib/api";

declare global {
  interface Window {
    google?: {
      accounts: {
        id: {
          initialize: (config: object) => void;
          prompt: () => void;
        };
      };
    };
  }
}

export default function RegisterPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (form.password.length < 8) {
      toast.error("Password must be at least 8 characters.");
      return;
    }
    setLoading(true);
    try {
      await apiFetch("/api/auth/register", {
        method: "POST",
        body: JSON.stringify(form),
        auth: false,
      });
      toast.success("Account created! Check your email for the verification code.");
      router.push(`/auth/verify-email?email=${encodeURIComponent(form.email)}`);
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Registration failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="mb-8">
        <h2 className="text-2xl md:text-3xl font-display font-bold text-[var(--color-brand-text)] tracking-tight">
          Create an Account
        </h2>
        <p className="mt-2 text-sm text-[var(--color-brand-text-muted)]">
          Join Luna Dynamics today. It&apos;s free.
        </p>
      </div>

      {/* Google Sign-in */}
      <button
        type="button"
        onClick={() => toast("Google login coming soon — add your Client ID in .env.local")}
        className="w-full flex items-center justify-center gap-3 px-4 py-3  border border-[var(--color-brand-border)] bg-white hover:bg-gray-50 transition-colors text-sm font-semibold text-[var(--color-brand-text)] mb-6"
      >
        <svg width="18" height="18" viewBox="0 0 48 48">
          <path fill="#4285F4" d="M44.5 20H24v8.5h11.8C34.7 33.9 30.1 37 24 37c-7.2 0-13-5.8-13-13s5.8-13 13-13c3.1 0 5.9 1.1 8.1 2.9l6.4-6.4C34.6 4.1 29.6 2 24 2 11.8 2 2 11.8 2 24s9.8 22 22 22c11 0 21-8 21-22 0-1.3-.2-2.7-.5-4z"/>
          <path fill="#34A853" d="M6.3 14.7l7 5.1C15.1 16.1 19.2 13 24 13c3.1 0 5.9 1.1 8.1 2.9l6.4-6.4C34.6 4.1 29.6 2 24 2c-7.6 0-14.1 4.5-17.7 11.1l-.1-.4z"/>
          <path fill="#FBBC05" d="M24 46c5.9 0 10.8-2 14.4-5.4l-6.7-5.5C29.7 36.8 27 38 24 38c-6.1 0-11.2-4.1-13-9.7l-7 5.4C7.8 41.1 15.3 46 24 46z"/>
          <path fill="#EA4335" d="M44.5 20H24v8.5h11.8c-.5 2.5-2 4.7-4.1 6.2l6.7 5.5C42.5 37.4 46 31.3 46 24c0-1.3-.2-2.7-.5-4l-1-.1z"/>
        </svg>
        Continue with Google
      </button>

      <div className="relative mb-6">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-[var(--color-brand-border)]" />
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="bg-white px-3 text-[var(--color-brand-text-muted)]">or register with email</span>
        </div>
      </div>

      <form className="space-y-5" onSubmit={handleSubmit}>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="firstName" className="label-base">First name</label>
            <input
              id="firstName" name="firstName" type="text" required autoComplete="given-name"
              value={form.firstName} onChange={handleChange}
              className="input-base mt-1" placeholder="Jane"
            />
          </div>
          <div>
            <label htmlFor="lastName" className="label-base">Last name</label>
            <input
              id="lastName" name="lastName" type="text" required autoComplete="family-name"
              value={form.lastName} onChange={handleChange}
              className="input-base mt-1" placeholder="Smith"
            />
          </div>
        </div>

        <div>
          <label htmlFor="email" className="label-base">Email address</label>
          <input
            id="email" name="email" type="email" required autoComplete="email"
            value={form.email} onChange={handleChange}
            className="input-base mt-1" placeholder="jane@example.com"
          />
        </div>

        <div>
          <label htmlFor="password" className="label-base">Password</label>
          <div className="mt-1 relative rounded-md">
            <input
              id="password" name="password" type={showPassword ? "text" : "password"}
              required autoComplete="new-password" minLength={8}
              value={form.password} onChange={handleChange}
              className="input-base pr-10" placeholder="Min. 8 characters"
            />
            <button
              type="button"
              className="absolute inset-y-0 right-0 pr-3 flex items-center text-[var(--color-brand-text-muted)] hover:text-[var(--color-brand-blue)]"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        <button
          type="submit" disabled={loading}
          className="w-full btn-primary justify-center py-3 disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {loading ? "Creating account..." : "Create Account"}
        </button>
      </form>

      <p className="mt-8 text-center text-sm text-[var(--color-brand-text-muted)]">
        Already have an account?{" "}
        <Link href="/auth/login" className="font-semibold text-[var(--color-brand-blue)] hover:underline">
          Sign in
        </Link>
      </p>
    </>
  );
}
