"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { HostLoginFormValues, HostAuthFormState } from "../../types/host-auth.types";
import { validateLoginForm } from "../../lib/validations/host-auth.validation";
import AuthSuccessState from "./AuthSuccessState";
import AuthNavigationTabs from "../shared/AuthNavigationTabs";
import { cn, extractApiError } from "../../lib/utils";
import { useLoginMutation } from "../../hooks/useAuthHooks";
import {
  Eye,
  EyeOff,
  AlertCircle,
  ArrowRight,
  ShieldCheck,
  Lock,
  Mail,
} from "lucide-react";

export default function HostLoginForm() {
  const router = useRouter();

  // Controlled form values state
  const [formData, setFormData] = useState<HostLoginFormValues>({
    email: "",
    password: "",
    rememberMe: false,
  });

  // Overall form visual state
  const [formState, setFormState] = useState<HostAuthFormState<HostLoginFormValues>>({
    values: formData,
    isSubmitting: false,
    submitStatus: "idle",
  });

  // Client-side validation errors state
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [showPassword, setShowPassword] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    if (errors[name as keyof typeof errors]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[name as keyof typeof errors];
        return copy;
      });
    }
  };

  const loginMutation = useLoginMutation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const validationErrors = validateLoginForm(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setFormState((prev) => ({ ...prev, isSubmitting: true }));

    try {
      await loginMutation.mutateAsync({
        email: formData.email.trim(),
        password: formData.password,
      });
    } catch (error: any) {
      setFormState((prev) => ({
        ...prev,
        isSubmitting: false,
      }));

      if (
        error.response?.data?.message ===
        "Please verify your email address before logging in"
      ) {
        showToast("Please verify your email address before logging in. Redirecting...");
        setTimeout(() => {
          router.push(`/verify-email?email=${encodeURIComponent(formData.email)}`);
        }, 1500);
      } else {
        showToast(extractApiError(error, "Login failed. Please check your credentials."));
      }
    }
  };

  if (formState.submitStatus === "success") {
    return (
      <AuthSuccessState
        title="Welcome Back!"
        description="Your Host session has been successfully authenticated. Directing you to the host command center..."
        buttonText="Go to Dashboard"
        buttonHref="/host/dashboard"
      />
    );
  }

  return (
    <div className="relative w-full max-w-xl mx-auto flex flex-col gap-6 animate-fadeIn text-[#1a1510]">
      {/* Toast Alert popup */}
      {toastMessage && (
        <div className="fixed top-5 right-5 z-50 bg-white border border-[#8d632b] text-[#1a1510] px-5 py-3.5 rounded-xl shadow-[0_10px_35px_rgba(141,99,43,0.2)] text-xs sm:text-sm animate-fadeIn flex items-center gap-2.5 backdrop-blur-md">
          <AlertCircle className="w-4 h-4 text-[#8d632b] shrink-0" />
          <span className="font-medium">{toastMessage}</span>
        </div>
      )}

      {/* Unified Master Tabs: Sign In | User Register | Host Register */}
      <AuthNavigationTabs activeTab="login" />

      {/* Main Login Card */}
      <div className="bg-white border border-[rgba(126,93,47,0.18)] p-6 sm:p-10 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.05)] w-full relative overflow-hidden">
        {/* Header section */}
        <div className="flex flex-col gap-2 mb-8">
          <h2 className="font-['Georgia',serif] font-normal text-3xl sm:text-4xl text-[#1a1510] tracking-tight">
            Host Sign In
          </h2>
          <div className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm">
            <span className="text-[#6e6255]">Want to run wedding competitions?</span>
            <Link
              href="/host/register"
              className="font-bold text-[#8d632b] hover:text-[#b8843d] transition-colors duration-200 flex items-center gap-1"
            >
              <span>Apply to become a host</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Semantic Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          {/* Email Address */}
          <div className="flex flex-col w-full gap-1.5">
            <label
              htmlFor="email"
              className="font-sans font-bold text-xs uppercase tracking-wider text-[#1a1510]"
            >
              Host Email Address
            </label>
            <input
              type="email"
              id="email"
              name="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={handleInputChange}
              disabled={formState.isSubmitting}
              className={cn(
                "w-full bg-white border border-[rgba(126,93,47,0.25)] rounded-xl px-4 py-3 font-sans text-xs sm:text-sm text-[#1a1510] placeholder:text-[#6e6255]/50 transition-all duration-200 outline-none hover:border-[#8d632b]/50 focus:border-[#8d632b] focus:ring-1 focus:ring-[#8d632b]",
                errors.email && "border-red-500 ring-1 ring-red-500"
              )}
            />
            {errors.email && (
              <span className="font-sans text-[11px] text-red-600 font-medium mt-1 self-start flex items-center gap-1.5 animate-fadeIn">
                <AlertCircle className="w-3 h-3 shrink-0" />
                <span>{errors.email}</span>
              </span>
            )}
          </div>

          {/* Password */}
          <div className="flex flex-col w-full gap-1.5">
            <div className="flex items-center justify-between">
              <label
                htmlFor="password"
                className="font-sans font-bold text-xs uppercase tracking-wider text-[#1a1510]"
              >
                Password
              </label>
              <Link
                href="/forgot-password"
                className="text-xs text-[#8d632b] hover:text-[#b8843d] transition-colors duration-200"
              >
                Forgot Password?
              </Link>
            </div>
            <div className="relative w-full">
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                name="password"
                autoComplete="current-password"
                placeholder="Enter your host password"
                value={formData.password}
                onChange={handleInputChange}
                disabled={formState.isSubmitting}
                className={cn(
                  "w-full bg-white border border-[rgba(126,93,47,0.25)] rounded-xl pl-4 pr-11 py-3 font-sans text-xs sm:text-sm text-[#1a1510] placeholder:text-[#6e6255]/50 transition-all duration-200 outline-none hover:border-[#8d632b]/50 focus:border-[#8d632b] focus:ring-1 focus:ring-[#8d632b]",
                  errors.password && "border-red-500 ring-1 ring-red-500"
                )}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#6e6255] hover:text-[#8d632b] p-1 cursor-pointer select-none transition-colors"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            {errors.password && (
              <span className="font-sans text-[11px] text-red-600 font-medium mt-1 self-start flex items-center gap-1.5 animate-fadeIn">
                <AlertCircle className="w-3 h-3 shrink-0" />
                <span>{errors.password}</span>
              </span>
            )}
          </div>

          {/* Remember Me Checkbox */}
          <div className="flex items-center gap-3 pt-1">
            <input
              type="checkbox"
              id="rememberMe"
              name="rememberMe"
              checked={formData.rememberMe}
              onChange={handleInputChange}
              disabled={formState.isSubmitting}
              className="w-4.5 h-4.5 rounded border border-[rgba(126,93,47,0.3)] bg-white text-[#8d632b] focus:ring-0 focus:ring-offset-0 focus:outline-none accent-[#8d632b] transition-all duration-200 cursor-pointer"
            />
            <label
              htmlFor="rememberMe"
              className="font-sans text-xs sm:text-sm text-[#1a1510] select-none cursor-pointer"
            >
              Remember this device for 30 days
            </label>
          </div>

          {/* Submit Button */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={formState.isSubmitting}
              className="w-full btn-racing-red py-3.5 px-6 rounded-xl text-white font-heading font-black text-xs sm:text-sm tracking-widest uppercase shadow-[0_4px_14px_rgba(141,99,43,0.3)] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed select-none active:scale-[0.99]"
            >
              <span>{formState.isSubmitting ? "Authenticating..." : "Sign In to Host Portal"}</span>
              {!formState.isSubmitting && <ArrowRight className="w-4 h-4" />}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
