"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ResetPasswordFormValues, UserAuthFormState } from "../../types/user-auth.types";
import { validateResetPasswordForm } from "../../lib/validations/user-auth.validation";
import { cn, extractApiError } from "../../lib/utils";
import { useSearchParams } from "next/navigation";
import { useResetPasswordMutation } from "../../hooks/useUserHooks";
import { Eye, EyeOff, Lock, ArrowRight, ArrowLeft, AlertCircle, CheckCircle2 } from "lucide-react";

export default function ResetPasswordForm() {
  const [formData, setFormData] = useState<ResetPasswordFormValues>({
    password: "",
    confirmPassword: "",
  });

  const [formState, setFormState] = useState<UserAuthFormState<ResetPasswordFormValues>>({
    values: formData,
    isSubmitting: false,
    submitStatus: "idle",
  });

  const [errors, setErrors] = useState<{ password?: string; confirmPassword?: string; form?: string }>({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name as keyof typeof errors] || errors.form) {
      setErrors((prev) => ({ ...prev, [name]: undefined, form: undefined }));
    }
  };

  const searchParams = useSearchParams();
  const token = searchParams.get("token");
  const mutation = useResetPasswordMutation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const validationErrors = validateResetPasswordForm(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    if (!token) {
      setErrors({ form: "Reset token is missing from the URL. Please use the link sent to your email." });
      return;
    }

    setFormState((prev) => ({
      ...prev,
      isSubmitting: true,
    }));

    try {
      await mutation.mutateAsync({
        token,
        newPassword: formData.password,
      });

      setFormState({
        values: formData,
        isSubmitting: false,
        submitStatus: "success",
      });
    } catch (err: any) {
      setErrors({
        form: extractApiError(err, "Failed to reset password. The link might be expired or invalid."),
      });
      setFormState((prev) => ({
        ...prev,
        isSubmitting: false,
      }));
    }
  };

  if (formState.submitStatus === "success") {
    return (
      <div className="bg-white border border-[rgba(126,93,47,0.18)] p-8 sm:p-12 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.05)] w-full max-w-xl mx-auto flex flex-col items-center text-center animate-fadeIn select-none relative overflow-hidden text-[#1a1510]">
        <div className="w-16 h-16 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center mb-6 shadow-sm">
          <CheckCircle2 className="w-8 h-8 text-emerald-600 animate-scaleIn" />
        </div>

        <h2 className="font-['Georgia',serif] font-normal text-2xl sm:text-3xl text-[#1a1510] tracking-tight mb-3">
          Password Reset Successful
        </h2>
        <p className="font-sans text-xs sm:text-sm text-[#6e6255] leading-relaxed mb-8 max-w-sm">
          Your credentials have been securely updated. You can now sign in to your Wedding Draws account.
        </p>

        <Link
          href="/login"
          className="btn-racing-red py-3.5 px-8 rounded-xl text-white font-heading font-black text-xs uppercase tracking-widest shadow-[0_4px_14px_rgba(141,99,43,0.3)] transition-all flex items-center gap-2 cursor-pointer select-none"
        >
          <span>Sign In to Account</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-white border border-[rgba(126,93,47,0.18)] p-6 sm:p-10 rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.05)] w-full max-w-xl mx-auto flex flex-col gap-6 animate-fadeIn relative overflow-hidden text-[#1a1510]">
      {/* Header section */}
      <div className="flex flex-col gap-2 mb-2">
        <h2 className="font-['Georgia',serif] font-normal text-3xl sm:text-4xl text-[#1a1510] tracking-tight">
          Reset Password
        </h2>
        <p className="font-sans text-xs sm:text-sm text-[#6e6255] leading-relaxed">
          Create a new secure password for your account below.
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        {errors.form && (
          <div className="bg-red-50 border border-red-200 text-red-600 text-xs p-3.5 rounded-xl text-center animate-fadeIn flex items-center justify-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
            <span>{errors.form}</span>
          </div>
        )}

        {/* New Password */}
        <div className="flex flex-col w-full gap-1.5">
          <label htmlFor="password" className="font-sans font-bold text-xs uppercase tracking-wider text-[#1a1510]">
            New Password
          </label>
          <div className="relative w-full">
            <input
              type={showPassword ? "text" : "password"}
              id="password"
              name="password"
              autoComplete="new-password"
              placeholder="••••••••"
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

        {/* Confirm Password */}
        <div className="flex flex-col w-full gap-1.5">
          <label htmlFor="confirmPassword" className="font-sans font-bold text-xs uppercase tracking-wider text-[#1a1510]">
            Confirm Password
          </label>
          <div className="relative w-full">
            <input
              type={showConfirmPassword ? "text" : "password"}
              id="confirmPassword"
              name="confirmPassword"
              placeholder="••••••••"
              value={formData.confirmPassword}
              onChange={handleInputChange}
              disabled={formState.isSubmitting}
              className={cn(
                "w-full bg-white border border-[rgba(126,93,47,0.25)] rounded-xl pl-4 pr-11 py-3 font-sans text-xs sm:text-sm text-[#1a1510] placeholder:text-[#6e6255]/50 transition-all duration-200 outline-none hover:border-[#8d632b]/50 focus:border-[#8d632b] focus:ring-1 focus:ring-[#8d632b]",
                errors.confirmPassword && "border-red-500 ring-1 ring-red-500"
              )}
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#6e6255] hover:text-[#8d632b] p-1 cursor-pointer select-none transition-colors"
              aria-label={showConfirmPassword ? "Hide password" : "Show password"}
            >
              {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
          {errors.confirmPassword && (
            <span className="font-sans text-[11px] text-red-600 font-medium mt-1 self-start flex items-center gap-1.5 animate-fadeIn">
              <AlertCircle className="w-3 h-3 shrink-0" />
              <span>{errors.confirmPassword}</span>
            </span>
          )}
        </div>

        <button
          type="submit"
          disabled={formState.isSubmitting}
          className="w-full btn-racing-red py-3.5 px-6 rounded-xl text-white font-heading font-black text-xs sm:text-sm tracking-widest uppercase shadow-[0_4px_14px_rgba(141,99,43,0.3)] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed select-none active:scale-[0.99] mt-2"
        >
          <span>{formState.isSubmitting ? "Updating Password..." : "Update Password"}</span>
          {!formState.isSubmitting && <ArrowRight className="w-4 h-4" />}
        </button>

        <div className="text-center mt-2">
          <Link
            href="/login"
            className="inline-flex items-center gap-1.5 font-sans font-bold text-xs text-[#6e6255] hover:text-[#8d632b] uppercase tracking-wider transition-colors duration-200"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Sign In</span>
          </Link>
        </div>
      </form>
    </div>
  );
}
