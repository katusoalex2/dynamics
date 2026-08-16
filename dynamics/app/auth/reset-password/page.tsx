"use client";

import { useState } from "react";
import Link from "next/link";
import { Eye, EyeOff } from "lucide-react";

export default function ResetPasswordPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!password || !confirmPassword) {
      setError("Both fields are required");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    if (password.length < 8) {
      setError("Password must be at least 8 characters");
      return;
    }
    setError("");
    // Submit logic
    setIsSuccess(true);
  };

  return (
    <>
      <div className="mb-10 text-center lg:text-left">
        <h2 className="text-3xl font-display font-bold text-[var(--color-brand-text)] tracking-tight">
          Set new password
        </h2>
        <p className="mt-3 text-[var(--color-brand-text-muted)]">
          Please enter your new password below
        </p>
      </div>

      <div className="bg-white">
        {!isSuccess ? (
          <form className="space-y-6" onSubmit={handleSubmit}>
            
            {error && (
              <div className="bg-[var(--color-brand-red)]/10 border border-[var(--color-brand-red)]/30 rounded-md p-3 text-sm text-[var(--color-brand-red)] font-mono text-center">
                {error}
              </div>
            )}

            <div>
              <label htmlFor="password" className="label-base">
                New Password
              </label>
              <div className="mt-1 relative rounded-md shadow-sm">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={`input-base pr-10 ${error ? 'input-error' : ''}`}
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-[var(--color-brand-text-muted)] hover:text-[var(--color-brand-blue)]"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>

            <div>
              <label htmlFor="confirmPassword" className="label-base">
                Confirm New Password
              </label>
              <div className="mt-1 relative rounded-md shadow-sm">
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type={showPassword ? "text" : "password"}
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className={`input-base pr-10 ${error ? 'input-error' : ''}`}
                />
              </div>
            </div>

            <div>
              <button
                type="submit"
                className="w-full btn-primary justify-center py-3"
              >
                Reset Password
              </button>
            </div>
          </form>
        ) : (
          <div className="text-center space-y-6">
            <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4 border border-green-500/50">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-[var(--color-brand-text)]">Password Updated</h3>
            <p className="text-[var(--color-brand-text-muted)]">
              Your password has been successfully reset.
            </p>
            <Link href="/auth/login" className="flex w-full btn-primary justify-center py-3 mt-6">
              Continue to Sign In
            </Link>
          </div>
        )}
      </div>
    </>
  );
}
