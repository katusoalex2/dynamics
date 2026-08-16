"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense } from "react";
import toast from "react-hot-toast";
import { apiFetch } from "../../../lib/api";
import { setToken } from "../../../lib/auth";

function VerifyEmailContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const email = searchParams.get("email") || "";

  const [code, setCode] = useState(["", "", "", "", "", ""]);
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);

  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  useEffect(() => {
    if (countdown <= 0) return;
    const timer = setTimeout(() => setCountdown((c) => c - 1), 1000);
    return () => clearTimeout(timer);
  }, [countdown]);

  const handleChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;
    const newCode = [...code];
    newCode[index] = value.slice(-1);
    setCode(newCode);
    if (value && index < 5) inputRefs.current[index + 1]?.focus();
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !code[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    const newCode = [...code];
    pasted.split("").forEach((char, i) => { newCode[i] = char; });
    setCode(newCode);
    const nextEmpty = newCode.findIndex((c) => !c);
    inputRefs.current[nextEmpty === -1 ? 5 : nextEmpty]?.focus();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const fullCode = code.join("");
    if (fullCode.length < 6) { toast.error("Please enter the full 6-digit code."); return; }
    setLoading(true);
    try {
      const data = await apiFetch<{ token: string }>("/api/auth/verify-email", {
        method: "POST",
        body: JSON.stringify({ email, code: fullCode }),
        auth: false,
      });
      setToken(data.token);
      toast.success("Email verified! Welcome to Luna Dynamics.");
      router.push("/");
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Invalid code.");
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    if (countdown > 0) return;
    setResending(true);
    try {
      await apiFetch("/api/auth/resend-verification", {
        method: "POST",
        body: JSON.stringify({ email }),
        auth: false,
      });
      toast.success("A new code has been sent to your email.");
      setCountdown(60);
      setCode(["", "", "", "", "", ""]);
      inputRefs.current[0]?.focus();
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Could not resend code.");
    } finally {
      setResending(false);
    }
  };

  return (
    <>
      <div className="mb-8 text-center">
        <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-5">
          <span className="text-3xl">📬</span>
        </div>
        <h2 className="text-2xl md:text-3xl font-display font-bold text-[var(--color-brand-text)] tracking-tight">
          Check Your Email
        </h2>
        <p className="mt-2 text-sm text-[var(--color-brand-text-muted)]">
          We sent a 6-digit code to{" "}
          <span className="font-semibold text-[var(--color-brand-text)]">{email || "your email"}</span>
        </p>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="flex items-center justify-center gap-2 mb-8" onPaste={handlePaste}>
          {code.map((digit, i) => (
            <input
              key={i}
              ref={(el) => { inputRefs.current[i] = el; }}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) => handleChange(i, e.target.value)}
              onKeyDown={(e) => handleKeyDown(i, e)}
              className="w-12 h-14 text-center text-2xl font-bold font-mono rounded-xl border-2 border-[var(--color-brand-border)] bg-white text-[var(--color-brand-text)] focus:outline-none focus:border-[var(--color-brand-blue)] focus:ring-2 focus:ring-[var(--color-brand-blue)]/20 transition-all"
            />
          ))}
        </div>

        <button
          type="submit" disabled={loading}
          className="w-full btn-primary justify-center py-3 disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {loading ? "Verifying..." : "Verify Email"}
        </button>
      </form>

      <div className="mt-6 text-center">
        <p className="text-sm text-[var(--color-brand-text-muted)]">
          Didn&apos;t receive it?{" "}
          <button
            onClick={handleResend}
            disabled={resending || countdown > 0}
            className="font-semibold text-[var(--color-brand-blue)] hover:underline disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {resending ? "Sending..." : countdown > 0 ? `Resend in ${countdown}s` : "Resend code"}
          </button>
        </p>
      </div>
    </>
  );
}

export default function VerifyEmailPage() {
  return (
    <Suspense fallback={<div className="text-center py-10">Loading...</div>}>
      <VerifyEmailContent />
    </Suspense>
  );
}
