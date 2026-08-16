"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle } from "lucide-react";
import toast from "react-hot-toast";
import { apiFetch } from "../../../lib/api";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await apiFetch("/api/auth/forgot-password", {
        method: "POST",
        body: JSON.stringify({ email }),
        auth: false,
      });
      setSent(true);
      toast.success("Check your email for the reset link.");
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  if (sent) {
    return (
      <div className="text-center">
        <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-5">
          <CheckCircle size={32} className="text-green-500" />
        </div>
        <h2 className="text-2xl font-display font-bold text-[var(--color-brand-text)] mb-3">
          Check Your Inbox
        </h2>
        <p className="text-sm text-[var(--color-brand-text-muted)] mb-8">
          If an account exists for <strong>{email}</strong>, a password reset link has been sent. Check your spam folder if you don&apos;t see it.
        </p>
        <Link href="/auth/login" className="btn-primary py-3 px-8 justify-center">
          Back to Sign In
        </Link>
      </div>
    );
  }

  return (
    <>
      <div className="mb-8">
        <h2 className="text-2xl md:text-3xl font-display font-bold text-[var(--color-brand-text)] tracking-tight">
          Forgot Password
        </h2>
        <p className="mt-2 text-sm text-[var(--color-brand-text-muted)]">
          Enter your email and we&apos;ll send you a reset link.
        </p>
      </div>

      <form className="space-y-5" onSubmit={handleSubmit}>
        <div>
          <label htmlFor="email" className="label-base">Email address</label>
          <input
            id="email" name="email" type="email" required autoComplete="email"
            value={email} onChange={(e) => setEmail(e.target.value)}
            className="input-base mt-1" placeholder="you@example.com"
          />
        </div>
        <button
          type="submit" disabled={loading}
          className="w-full btn-primary justify-center py-3 disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {loading ? "Sending..." : "Send Reset Link"}
        </button>
      </form>

      <p className="mt-8 text-center text-sm text-[var(--color-brand-text-muted)]">
        Remember your password?{" "}
        <Link href="/auth/login" className="font-semibold text-[var(--color-brand-blue)] hover:underline">
          Sign In
        </Link>
      </p>
    </>
  );
}
