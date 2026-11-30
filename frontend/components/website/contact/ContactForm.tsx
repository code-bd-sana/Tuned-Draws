"use client";

import React, { useState } from "react";
import InputField from "../shared/InputField";
import TextareaField from "../shared/TextareaField";
import PrimaryButton from "../shared/PrimaryButton";
import { ContactFormValues } from "../../../types/contact.types";
import { cn } from "../../../lib/utils";
import { contactService } from "../../../services/contact.service";

const SUBJECT_OPTIONS = [
  { value: "", label: "Select a topic..." },
  { value: "draw-query", label: "Questions about a Draw" },
  { value: "hosting", label: "Hosting Competitions" },
  { value: "billing", label: "Payment & Subscription" },
  { value: "bug-report", label: "Technical Support" },
  { value: "other", label: "Other Inquiries" },
];

/**
 * Stateful Contact Form component with backend SMTP integration,
 * validation feedback, and accessible success/error alerts.
 */
export default function ContactForm() {
  const [formValues, setFormValues] = useState<ContactFormValues>({
    fullName: "",
    email: "",
    subject: "",
    message: "",
    agreeToPolicy: false,
  });

  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormValues, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    const val =
      type === "checkbox" ? (e.target as HTMLInputElement).checked : value;

    setFormValues((prev) => ({
      ...prev,
      [name]: val,
    }));

    // Clear error message when user starts typing again
    if (errors[name as keyof ContactFormValues]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof ContactFormValues, string>> = {};

    if (!formValues.fullName.trim()) {
      newErrors.fullName = "Full name is required.";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formValues.email.trim()) {
      newErrors.email = "Email address is required.";
    } else if (!emailRegex.test(formValues.email)) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!formValues.subject) {
      newErrors.subject = "Please select an inquiry topic.";
    }

    if (!formValues.message.trim()) {
      newErrors.message = "Message content is required.";
    } else if (formValues.message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters long.";
    }

    if (!formValues.agreeToPolicy) {
      newErrors.agreeToPolicy = "You must agree to the privacy policy.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      await contactService.sendContactMessage({
        name: formValues.fullName,
        email: formValues.email,
        subject: formValues.subject,
        message: formValues.message,
      });

      setIsSuccess(true);
      setFormValues({
        fullName: "",
        email: "",
        subject: "",
        message: "",
        agreeToPolicy: false,
      });
    } catch (err: any) {
      setSubmitError(
        err.response?.data?.message ||
          err.message ||
          "Failed to send message. Please try again or chat with us directly on WhatsApp."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="relative w-full rounded-2xl border border-[rgba(126,93,47,0.18)] bg-white p-6 sm:p-8 md:p-10 shadow-[0_4px_20px_rgba(0,0,0,0.06)] backdrop-blur-md">
      <div className="flex items-center gap-2 mb-2">
        <span className="h-1.5 w-1.5 rounded-full bg-[#8d632b] animate-pulse" />
        <span className="font-heading text-[10px] font-bold uppercase tracking-[0.2em] text-[#8d632b]">
          DIRECT ENQUIRY
        </span>
      </div>
      <h2 className="font-serif font-bold text-2xl sm:text-3xl text-[#1a1510] tracking-normal mb-6">
        Send Us a Message
      </h2>

      {/* Submit Error Notification */}
      {submitError && (
        <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 font-sans text-xs flex items-center justify-between">
          <span>⚠️ {submitError}</span>
          <button
            onClick={() => setSubmitError(null)}
            className="text-red-500 hover:text-red-700 font-bold ml-2 cursor-pointer"
          >
            ✕
          </button>
        </div>
      )}

      {/* Success Notification Alert */}
      {isSuccess ? (
        <div className="bg-white border border-[rgba(126,93,47,0.25)] text-[#1a1510] rounded-2xl p-8 flex flex-col items-center text-center animate-fadeIn shadow-md">
          <div className="w-16 h-16 rounded-full bg-[#fbf5e9] border border-[rgba(126,93,47,0.25)] flex items-center justify-center mb-4 shadow-xs">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2.5}
              stroke="currentColor"
              className="w-8 h-8 text-[#8d632b]"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
            </svg>
          </div>
          <h3 className="font-serif font-bold text-2xl text-[#1a1510] mb-2">Message Sent!</h3>
          <p className="font-sans text-xs sm:text-sm text-[#6e6255] leading-relaxed max-w-sm mb-6">
            Thank you for reaching out. Your enquiry has been received by our wedding concierge team. We will respond via email within 24 hours.
          </p>
          <button 
            type="button"
            onClick={() => setIsSuccess(false)} 
            className="btn-racing-red px-6 py-3 rounded-xl font-heading text-xs font-bold uppercase tracking-wider text-[#241a0e] shadow-md transition-all hover:scale-105 cursor-pointer"
          >
            Send Another Message
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          {/* Full Name */}
          <div className="flex flex-col w-full">
            <label
              htmlFor="fullName"
              className="font-heading text-xs font-bold uppercase tracking-wider text-[#1a1510] mb-1.5 self-start select-none"
            >
              Full Name <span className="text-[#8d632b]">*</span>
            </label>
            <input
              type="text"
              id="fullName"
              name="fullName"
              placeholder="Eleanor Vance"
              value={formValues.fullName}
              onChange={handleInputChange}
              disabled={isSubmitting}
              required
              className={cn(
                "w-full rounded-xl border border-[rgba(126,93,47,0.22)] bg-white px-4 py-3 font-sans text-xs md:text-sm text-[#1a1510] placeholder:text-[#9c8e7f] outline-none transition-all duration-200 focus:border-[#8d632b] focus:ring-1 focus:ring-[#8d632b]/30",
                errors.fullName && "border-red-500 focus:border-red-500",
                isSubmitting && "opacity-50 cursor-not-allowed"
              )}
            />
            {errors.fullName && (
              <span className="font-sans text-[11px] text-red-500 mt-1 self-start select-none">
                {errors.fullName}
              </span>
            )}
          </div>

          {/* Email Address */}
          <div className="flex flex-col w-full">
            <label
              htmlFor="email"
              className="font-heading text-xs font-bold uppercase tracking-wider text-[#1a1510] mb-1.5 self-start select-none"
            >
              Email Address <span className="text-[#8d632b]">*</span>
            </label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="eleanor@example.com"
              value={formValues.email}
              onChange={handleInputChange}
              disabled={isSubmitting}
              required
              className={cn(
                "w-full rounded-xl border border-[rgba(126,93,47,0.22)] bg-white px-4 py-3 font-sans text-xs md:text-sm text-[#1a1510] placeholder:text-[#9c8e7f] outline-none transition-all duration-200 focus:border-[#8d632b] focus:ring-1 focus:ring-[#8d632b]/30",
                errors.email && "border-red-500 focus:border-red-500",
                isSubmitting && "opacity-50 cursor-not-allowed"
              )}
            />
            {errors.email && (
              <span className="font-sans text-[11px] text-red-500 mt-1 self-start select-none">
                {errors.email}
              </span>
            )}
          </div>

          {/* Subject Dropdown */}
          <div className="flex flex-col w-full">
            <label
              htmlFor="subject"
              className="font-heading text-xs font-bold uppercase tracking-wider text-[#1a1510] mb-1.5 self-start select-none"
            >
              Inquiry Subject <span className="text-[#8d632b]">*</span>
            </label>
            <select
              id="subject"
              name="subject"
              value={formValues.subject}
              onChange={handleInputChange}
              disabled={isSubmitting}
              className={cn(
                "w-full appearance-none rounded-xl border border-[rgba(126,93,47,0.22)] bg-white px-4 py-3 font-sans text-xs md:text-sm text-[#1a1510] outline-none transition-all duration-200 focus:border-[#8d632b] focus:ring-1 focus:ring-[#8d632b]/30 cursor-pointer",
                errors.subject && "border-red-500 focus:border-red-500",
                isSubmitting && "opacity-50 cursor-not-allowed"
              )}
            >
              {SUBJECT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value} className="bg-white text-[#1a1510] py-2">
                  {opt.label}
                </option>
              ))}
            </select>
            {errors.subject && (
              <span className="font-sans text-[11px] text-red-500 mt-1 self-start select-none">
                {errors.subject}
              </span>
            )}
          </div>

          {/* Message Textarea */}
          <div className="flex flex-col w-full">
            <label
              htmlFor="message"
              className="font-heading text-xs font-bold uppercase tracking-wider text-[#1a1510] mb-1.5 self-start select-none"
            >
              Message Content <span className="text-[#8d632b]">*</span>
            </label>
            <textarea
              id="message"
              name="message"
              placeholder="Tell our wedding concierge team how we can assist you..."
              value={formValues.message}
              onChange={handleInputChange}
              disabled={isSubmitting}
              rows={5}
              required
              className={cn(
                "w-full rounded-xl border border-[rgba(126,93,47,0.22)] bg-white px-4 py-3 font-sans text-xs md:text-sm text-[#1a1510] placeholder:text-[#9c8e7f] outline-none transition-all duration-200 resize-none focus:border-[#8d632b] focus:ring-1 focus:ring-[#8d632b]/30",
                errors.message && "border-red-500 focus:border-red-500",
                isSubmitting && "opacity-50 cursor-not-allowed"
              )}
            />
            {errors.message && (
              <span className="font-sans text-[11px] text-red-500 mt-1 self-start select-none">
                {errors.message}
              </span>
            )}
          </div>

          {/* Privacy Policy Checkbox */}
          <div className="flex flex-col">
            <label className="flex items-start gap-3 cursor-pointer group select-none">
              <input
                type="checkbox"
                name="agreeToPolicy"
                checked={formValues.agreeToPolicy}
                onChange={handleInputChange}
                disabled={isSubmitting}
                className="w-4 h-4 rounded border-[rgba(126,93,47,0.25)] text-[#8d632b] bg-white focus:ring-[#8d632b]/20 cursor-pointer mt-1 accent-[#8d632b]"
              />
              <span className="font-sans font-medium text-xs md:text-sm text-[#6e6255] group-hover:text-[#1a1510] transition-colors duration-200">
                I agree to the <span className="text-[#8d632b] underline">Privacy Policy</span> and data processing terms
              </span>
            </label>
            {errors.agreeToPolicy && (
              <span className="font-sans text-[11px] text-red-500 mt-1.5 self-start select-none">
                {errors.agreeToPolicy}
              </span>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="btn-racing-red w-full py-4 mt-2 rounded-xl font-heading text-xs font-bold uppercase tracking-wider text-[#241a0e] shadow-md transition-all duration-300 hover:scale-[1.01] active:scale-98 disabled:opacity-50 cursor-pointer flex justify-center items-center gap-2"
          >
            {isSubmitting ? (
              <>
                <svg className="animate-spin h-4 w-4 text-[#241a0e]" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                <span>Sending...</span>
              </>
            ) : (
              <>
                <span>Send Message</span>
                <span className="leading-none">&#8594;</span>
              </>
            )}
          </button>
        </form>
      )}
    </div>
  );
}
