"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import WebsiteNavbar from "../../components/website/layout/WebsiteNavbar";
import WebsiteFooter from "../../components/website/layout/WebsiteFooter";
import { useBasket } from "../../features/basket/BasketContext";
import { useAuthUser } from "../../hooks/useAuthHooks";
import { ticketService } from "../../services/ticket.service";
import { userService } from "../../services/user.service";
import { toast } from "sonner";
import DobCalendarPicker from "../../components/ui/DobCalendarPicker";

interface FormErrors {
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  dateOfBirth?: string;
  addressLine1?: string;
  city?: string;
  postcode?: string;
}

export function calculateAge(dobString: string): number {
  if (!dobString) return 0;
  const dob = new Date(dobString);
  if (isNaN(dob.getTime())) return 0;
  const today = new Date();
  let age = today.getFullYear() - dob.getFullYear();
  const monthDiff = today.getMonth() - dob.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < dob.getDate())) {
    age--;
  }
  return age;
}

export default function CheckoutPage() {
  const router = useRouter();
  const { data: user, isLoading: isUserLoading } = useAuthUser();
  const { items, itemCount, totalTickets, totalPrice, clearBasket, isInitialized } = useBasket();
  const isOrderCompletedRef = useRef(false);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    dateOfBirth: "",
    addressLine1: "",
    addressLine2: "",
    city: "",
    postcode: "",
    country: "United Kingdom",
    saveToProfile: true,
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  // Auto-fill form once user data is loaded
  useEffect(() => {
    if (user) {
      // If address is stored as "Line 1, City, Postcode", split reasonably
      let street = user.address || "";
      let town = user.location || "";
      let code = "";

      if (street.includes(",")) {
        const parts = street.split(",").map((p) => p.trim());
        street = parts[0] || street;
        if (parts.length >= 2 && !town) town = parts[1];
        if (parts.length >= 3) code = parts[2];
      }

      let formattedDob = "";
      if (user.dateOfBirth) {
        try {
          const d = new Date(user.dateOfBirth);
          if (!isNaN(d.getTime())) {
            formattedDob = d.toISOString().split("T")[0];
          }
        } catch {}
      }

      setFormData((prev) => ({
        ...prev,
        firstName: prev.firstName || user.firstName || "",
        lastName: prev.lastName || user.lastName || "",
        email: prev.email || user.email || "",
        phone: prev.phone || user.phone || "",
        dateOfBirth: prev.dateOfBirth || formattedDob,
        addressLine1: prev.addressLine1 || street,
        city: prev.city || town,
        postcode: prev.postcode || code,
      }));
    }
  }, [user]);

  // Redirect if basket is empty (except when completing/redirecting an order)
  useEffect(() => {
    if (isInitialized && items.length === 0 && !isSubmitting && !isOrderCompletedRef.current) {
      router.replace("/basket");
    }
  }, [isInitialized, items.length, router, isSubmitting]);

  // Auto-save Date of Birth to user profile on blur if 18+
  const handleDobBlur = async (dobOverride?: string) => {
    const dobToSave = dobOverride || formData.dateOfBirth;
    if (!user || !dobToSave) return;
    const age = calculateAge(dobToSave);
    if (age >= 18) {
      try {
        await userService.updateProfile({ dateOfBirth: dobToSave });
      } catch (err) {
        console.error("Auto-save DOB error:", err);
      }
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (serverError) setServerError(null);
  };

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.firstName.trim()) newErrors.firstName = "First name is required";
    if (!formData.lastName.trim()) newErrors.lastName = "Last name is required";

    if (!formData.email.trim()) {
      newErrors.email = "Email address is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required for prize delivery";
    }

    if (!formData.dateOfBirth) {
      newErrors.dateOfBirth = "Date of birth is required to verify age (18+ only)";
    } else {
      const age = calculateAge(formData.dateOfBirth);
      if (age < 18) {
        newErrors.dateOfBirth = "You must be at least 18 years old. Processing refused.";
      }
    }

    if (!formData.addressLine1.trim()) newErrors.addressLine1 = "Street address is required";
    if (!formData.city.trim()) newErrors.city = "Town or City is required";
    if (!formData.postcode.trim()) newErrors.postcode = "Postal code is required";

    setErrors(newErrors);

    if (newErrors.dateOfBirth && newErrors.dateOfBirth.includes("refused")) {
      toast.error("You must be at least 18 years of age to purchase tickets. Processing refused.");
      return false;
    }

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      if (!errors.dateOfBirth?.includes("refused")) {
        toast.error("Please fill in all required fields");
      }
      return;
    }

    if (items.length === 0) {
      toast.error("Your basket is empty");
      router.push("/live-raffles");
      return;
    }

    setIsSubmitting(true);
    setServerError(null);

    try {
      const payload = {
        items: items.map((i) => ({
          raffleId: i.raffleId,
          quantity: i.quantity,
        })),
        shippingDetails: {
          firstName: formData.firstName.trim(),
          lastName: formData.lastName.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim(),
          dateOfBirth: formData.dateOfBirth,
          addressLine1: formData.addressLine1.trim(),
          addressLine2: formData.addressLine2?.trim() || undefined,
          city: formData.city.trim(),
          postcode: formData.postcode.trim().toUpperCase(),
          country: formData.country,
          saveToProfile: formData.saveToProfile,
        },
      };

      isOrderCompletedRef.current = true;
      const res = await ticketService.checkout(payload);

      // ALWAYS clear basket upon ordering & payment initiation
      clearBasket();

      // If gateway returns redirect URL (Cashflows)
      if (res?.url) {
        window.location.href = res.url;
        return;
      }

      // If simulated/test payment completed immediately
      toast.success("Order confirmed successfully! Revealing ticket entries...");

      const orderRef = res.orderNumber || res.transaction?.id || "COMPLETED";
      router.push(`/checkout/success?payment=success&ordernumber=${orderRef}`);
    } catch (err: any) {
      isOrderCompletedRef.current = false;
      console.error("Checkout error:", err);
      const msg =
        err?.response?.data?.message ||
        err?.message ||
        "Failed to process your order. Please check ticket availability.";
      setServerError(msg);
      toast.error(msg);
      setIsSubmitting(false);
    }
  };

  if (!isInitialized || (isUserLoading && !user)) {
    return (
      <div className="wedding-page min-h-screen flex flex-col bg-white text-[#1a1510] selection:bg-[#94632F] selection:text-white">
        <WebsiteNavbar />
        <div className="flex-1 flex items-center justify-center pt-24 bg-white">
          <div className="w-8 h-8 border-3 border-[#8d632b] border-t-transparent rounded-full animate-spin" />
        </div>
        <WebsiteFooter />
      </div>
    );
  }

  return (
    <div className="wedding-page min-h-screen flex flex-col bg-white text-[#1a1510] selection:bg-[#94632F] selection:text-white">
      <WebsiteNavbar />

      <main className="flex-1 pt-28 pb-20 bg-white">
        <div className="container-custom max-w-5xl mx-auto px-4 sm:px-6">
          {/* Header Title */}
          <div className="mb-8 pb-6 border-b border-[rgba(126,93,47,0.15)]">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#fbf9f5] border border-[rgba(126,93,47,0.25)] text-[10px] font-heading font-bold uppercase tracking-widest text-[#8d632b] mb-2 shadow-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-[#8d632b] animate-pulse" />
              OFFICIAL ENTRY ALLOCATION
            </div>
            <h1 className="font-['Georgia',serif] font-normal text-2xl sm:text-3xl text-[#1a1510] tracking-tight">
              Checkout &amp; Delivery Details
            </h1>
            <p className="font-sans text-xs text-[#6e6255] mt-1">
              Provide your delivery address so we know where to ship your prizes when you win.
            </p>
          </div>

          {/* Unauthenticated User Notice */}
          {!user && (
            <div className="mb-6 p-4 rounded-2xl bg-[#fbf9f5] border border-[rgba(126,93,47,0.25)] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs font-sans shadow-sm">
              <div className="flex items-center gap-2.5 text-[#1a1510]">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                  stroke="currentColor"
                  className="w-5 h-5 shrink-0 text-[#8d632b]"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m11.25 11.25.041-.02a.75.75 0 0 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.853l.041-.021M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-3.75h.008v.008H12V8.25Z"
                  />
                </svg>
                <span>
                  Already have a Wedding Draws account? Log in to auto-fill your saved address details.
                </span>
              </div>
              <Link
                href="/login?redirect=/checkout"
                className="btn-racing-red px-5 py-2 rounded-xl text-white font-heading font-black uppercase text-xs tracking-wider self-start sm:self-auto shrink-0 shadow-[0_4px_14px_rgba(141,99,43,0.3)]"
              >
                Log In
              </Link>
            </div>
          )}

          {serverError && (
            <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-xs font-sans text-red-700">
              <strong className="text-red-900">Checkout Alert:</strong> {serverError}
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Form: Contact & Shipping */}
            <form onSubmit={handleSubmit} className="lg:col-span-7 flex flex-col gap-6">
              {/* Contact Information */}
              <div className="bg-white border border-[rgba(126,93,47,0.18)] rounded-2xl p-6 shadow-[0_4px_20px_rgba(0,0,0,0.05)] flex flex-col gap-4">
                <h2 className="font-['Georgia',serif] font-normal text-base text-[#1a1510] pb-2 border-b border-[rgba(126,93,47,0.15)] flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-[#8d632b] text-white flex items-center justify-center text-[10px] font-bold shadow-xs">
                    1
                  </span>
                  Contact Information
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="font-sans font-bold text-[11px] uppercase tracking-wider text-[#6e6255]">
                      First Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      placeholder="First Name"
                      className={`h-11 px-3.5 rounded-xl border bg-white text-xs font-sans text-[#1a1510] outline-none focus:border-[#8d632b] focus:ring-1 focus:ring-[#8d632b] transition-all ${
                        errors.firstName ? "border-red-500" : "border-[rgba(126,93,47,0.25)]"
                      }`}
                    />
                    {errors.firstName && (
                      <span className="text-[10px] text-red-500">{errors.firstName}</span>
                    )}
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="font-sans font-bold text-[11px] uppercase tracking-wider text-[#6e6255]">
                      Last Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      placeholder="Last Name"
                      className={`h-11 px-3.5 rounded-xl border bg-white text-xs font-sans text-[#1a1510] outline-none focus:border-[#8d632b] focus:ring-1 focus:ring-[#8d632b] transition-all ${
                        errors.lastName ? "border-red-500" : "border-[rgba(126,93,47,0.25)]"
                      }`}
                    />
                    {errors.lastName && (
                      <span className="text-[10px] text-red-500">{errors.lastName}</span>
                    )}
                  </div>

                  <div className="flex flex-col gap-1.5 sm:col-span-2">
                    <label className="font-sans font-bold text-[11px] uppercase tracking-wider text-[#6e6255]">
                      Email Address (Ticket Confirmation) <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="your.email@example.com"
                      className={`h-11 px-3.5 rounded-xl border bg-white text-xs font-sans text-[#1a1510] outline-none focus:border-[#8d632b] focus:ring-1 focus:ring-[#8d632b] transition-all ${
                        errors.email ? "border-red-500" : "border-[rgba(126,93,47,0.25)]"
                      }`}
                    />
                    {errors.email && (
                      <span className="text-[10px] text-red-500">{errors.email}</span>
                    )}
                  </div>

                  <div className="flex flex-col gap-1.5 sm:col-span-2">
                    <label className="font-sans font-bold text-[11px] uppercase tracking-wider text-[#6e6255]">
                      Contact Phone (Delivery Notifications) <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+44 7700 900123"
                      className={`h-11 px-3.5 rounded-xl border bg-white text-xs font-sans text-[#1a1510] outline-none focus:border-[#8d632b] focus:ring-1 focus:ring-[#8d632b] transition-all ${
                        errors.phone ? "border-red-500" : "border-[rgba(126,93,47,0.25)]"
                      }`}
                    />
                    {errors.phone && (
                      <span className="text-[10px] text-red-500">{errors.phone}</span>
                    )}
                  </div>

                  <div className="flex flex-col gap-1.5 sm:col-span-2">
                    <div className="flex items-center justify-between">
                      <label className="font-sans font-bold text-[11px] uppercase tracking-wider text-[#6e6255]">
                        Date of Birth (18+ Only) <span className="text-red-500">*</span>
                      </label>
                      {formData.dateOfBirth && (
                        <span
                          className={`text-[10px] font-sans font-bold ${
                            calculateAge(formData.dateOfBirth) < 18
                              ? "text-red-600"
                              : "text-emerald-600"
                          }`}
                        >
                          {calculateAge(formData.dateOfBirth) < 18
                            ? `Age: ${calculateAge(formData.dateOfBirth)} (Under 18 — Processing Refused)`
                            : `Age: ${calculateAge(formData.dateOfBirth)} (Eligible)`}
                        </span>
                      )}
                    </div>
                    <DobCalendarPicker
                      name="dateOfBirth"
                      value={formData.dateOfBirth}
                      onChange={(val) => {
                        setFormData((prev) => ({ ...prev, dateOfBirth: val }));
                        if (errors.dateOfBirth) {
                          setErrors((prev) => ({ ...prev, dateOfBirth: undefined }));
                        }
                        if (serverError) setServerError(null);
                      }}
                      onBlur={(val) => handleDobBlur(val)}
                      hasError={!!errors.dateOfBirth}
                      maxDate={new Date().toISOString().split("T")[0]}
                    />
                    {errors.dateOfBirth ? (
                      <span className="text-[10px] text-red-500 font-bold">{errors.dateOfBirth}</span>
                    ) : (
                      <span className="text-[10px] text-[#6e6255]">
                        You must be 18 years or older to participate. Automatically saved to your profile.
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Shipping Address */}
              <div className="bg-white border border-[rgba(126,93,47,0.18)] rounded-2xl p-6 shadow-[0_4px_20px_rgba(0,0,0,0.05)] flex flex-col gap-4">
                <h2 className="font-['Georgia',serif] font-normal text-base text-[#1a1510] pb-2 border-b border-[rgba(126,93,47,0.15)] flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-[#8d632b] text-white flex items-center justify-center text-[10px] font-bold shadow-xs">
                    2
                  </span>
                  Prize Shipping Address
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5 sm:col-span-2">
                    <label className="font-sans font-bold text-[11px] uppercase tracking-wider text-[#6e6255]">
                      Address Line 1 <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="addressLine1"
                      value={formData.addressLine1}
                      onChange={handleChange}
                      placeholder="House number and street name"
                      className={`h-11 px-3.5 rounded-xl border bg-white text-xs font-sans text-[#1a1510] outline-none focus:border-[#8d632b] focus:ring-1 focus:ring-[#8d632b] transition-all ${
                        errors.addressLine1 ? "border-red-500" : "border-[rgba(126,93,47,0.25)]"
                      }`}
                    />
                    {errors.addressLine1 && (
                      <span className="text-[10px] text-red-500">{errors.addressLine1}</span>
                    )}
                  </div>

                  <div className="flex flex-col gap-1.5 sm:col-span-2">
                    <label className="font-sans font-bold text-[11px] uppercase tracking-wider text-[#6e6255]">
                      Address Line 2 (Optional)
                    </label>
                    <input
                      type="text"
                      name="addressLine2"
                      value={formData.addressLine2}
                      onChange={handleChange}
                      placeholder="Apartment, suite, unit, building floor"
                      className="h-11 px-3.5 rounded-xl border border-[rgba(126,93,47,0.25)] bg-white text-xs font-sans text-[#1a1510] outline-none focus:border-[#8d632b] focus:ring-1 focus:ring-[#8d632b] transition-all"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="font-sans font-bold text-[11px] uppercase tracking-wider text-[#6e6255]">
                      Town / City <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      placeholder="e.g. Manchester"
                      className={`h-11 px-3.5 rounded-xl border bg-white text-xs font-sans text-[#1a1510] outline-none focus:border-[#8d632b] focus:ring-1 focus:ring-[#8d632b] transition-all ${
                        errors.city ? "border-red-500" : "border-[rgba(126,93,47,0.25)]"
                      }`}
                    />
                    {errors.city && (
                      <span className="text-[10px] text-red-500">{errors.city}</span>
                    )}
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="font-sans font-bold text-[11px] uppercase tracking-wider text-[#6e6255]">
                      Postal Code <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="postcode"
                      value={formData.postcode}
                      onChange={handleChange}
                      placeholder="e.g. M1 1AA"
                      className={`h-11 px-3.5 rounded-xl border bg-white text-xs font-sans text-[#1a1510] outline-none focus:border-[#8d632b] uppercase transition-all ${
                        errors.postcode ? "border-red-500" : "border-[rgba(126,93,47,0.25)]"
                      }`}
                    />
                    {errors.postcode && (
                      <span className="text-[10px] text-red-500">{errors.postcode}</span>
                    )}
                  </div>

                  <div className="flex flex-col gap-1.5 sm:col-span-2">
                    <label className="font-sans font-bold text-[11px] uppercase tracking-wider text-[#6e6255]">
                      Country
                    </label>
                    <input
                      type="text"
                      name="country"
                      value={formData.country}
                      disabled
                      className="h-11 px-3.5 rounded-xl border border-[rgba(126,93,47,0.2)] bg-[#fbf9f5] text-xs font-sans text-[#6e6255] outline-none cursor-not-allowed"
                    />
                  </div>

                  {user && (
                    <div className="flex items-center gap-2 pt-2 sm:col-span-2">
                      <input
                        type="checkbox"
                        id="saveToProfile"
                        name="saveToProfile"
                        checked={formData.saveToProfile}
                        onChange={handleChange}
                        className="w-4 h-4 rounded text-[#8d632b] focus:ring-[#8d632b] accent-[#8d632b] cursor-pointer"
                      />
                      <label htmlFor="saveToProfile" className="text-xs font-sans text-[#1a1510] cursor-pointer select-none">
                        Save this shipping address to my profile for future competitions
                      </label>
                    </div>
                  )}
                </div>
              </div>

              {/* Submit CTA (Desktop only, mobile will trigger from sidebar) */}
              <div className="hidden lg:block">
                <button
                  type="submit"
                  disabled={
                    isSubmitting ||
                    items.length === 0 ||
                    (!!formData.dateOfBirth && calculateAge(formData.dateOfBirth) < 18)
                  }
                  className="btn-racing-red w-full h-14 rounded-xl font-heading font-black text-sm uppercase tracking-wider text-white shadow-[0_4px_14px_rgba(141,99,43,0.3)] active:scale-98 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Securing Your Tickets...</span>
                    </div>
                  ) : formData.dateOfBirth && calculateAge(formData.dateOfBirth) < 18 ? (
                    <span>Entry Refused (Must be 18+)</span>
                  ) : totalPrice === 0 ? (
                    <span>Claim Free Entry</span>
                  ) : (
                    <span>Confirm &amp; Pay — £{totalPrice.toFixed(2)}</span>
                  )}
                </button>
              </div>
            </form>

            {/* Right Column: Order Summary */}
            <div className="lg:col-span-5 flex flex-col gap-6 sticky top-24">
              <div className="bg-[#fbf9f5] border border-[rgba(126,93,47,0.18)] rounded-2xl p-6 shadow-md flex flex-col gap-4">
                <div className="flex items-center justify-between pb-3 border-b border-[rgba(126,93,47,0.15)]">
                  <h3 className="font-['Georgia',serif] font-normal text-base text-[#1a1510]">
                    Order Summary
                  </h3>
                  <Link
                    href="/basket"
                    className="font-sans text-xs text-[#8d632b] hover:underline font-bold"
                  >
                    Edit Basket
                  </Link>
                </div>

                {/* Items in basket */}
                <div className="flex flex-col divide-y divide-[rgba(126,93,47,0.15)] max-h-[300px] overflow-y-auto">
                  {items.map((item) => (
                    <div key={item.raffleId} className="py-3 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-white shrink-0 border border-[rgba(126,93,47,0.18)]">
                          <Image
                            src={
                              item.image ||
                              "https://placehold.co/400x300/12141C/D4A863?text=Wedding+Draw"
                            }
                            alt={item.title}
                            fill
                            unoptimized
                            className="object-cover"
                          />
                        </div>
                        <div className="flex flex-col min-w-0">
                          <span className="font-['Georgia',serif] font-normal text-xs text-[#1a1510] truncate">
                            {item.title}
                          </span>
                          <span className="font-sans text-[11px] text-[#6e6255]">
                            {item.quantity} × £{item.pricePerTicket.toFixed(2)}
                          </span>
                        </div>
                      </div>
                      <span className="font-['Georgia',serif] font-bold text-xs text-[#8d632b] shrink-0">
                        £{(item.pricePerTicket * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Pricing summary */}
                <div className="pt-3 border-t border-[rgba(126,93,47,0.15)] flex flex-col gap-2">
                  <div className="flex items-center justify-between text-xs font-sans">
                    <span className="text-[#6e6255]">Subtotal</span>
                    <span className="font-semibold text-[#1a1510]">
                      £{totalPrice.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs font-sans">
                    <span className="text-[#6e6255]">Transaction Fee</span>
                    <span className="font-bold text-emerald-600">FREE</span>
                  </div>
                  <div className="pt-3 border-t border-[rgba(126,93,47,0.15)] flex items-center justify-between">
                    <span className="font-sans font-bold text-sm text-[#1a1510] uppercase tracking-wide">
                      Total Due
                    </span>
                    <span className="font-['Georgia',serif] font-bold text-2xl text-[#8d632b]">
                      £{totalPrice.toFixed(2)}
                    </span>
                  </div>
                </div>

                {/* Mobile visible submit button */}
                <div className="lg:hidden pt-2">
                  <button
                    type="button"
                    onClick={handleSubmit}
                    disabled={
                      isSubmitting ||
                      items.length === 0 ||
                      (!!formData.dateOfBirth && calculateAge(formData.dateOfBirth) < 18)
                    }
                    className="btn-racing-red w-full h-12 rounded-xl font-heading font-black text-xs uppercase tracking-wider text-white shadow-[0_4px_14px_rgba(141,99,43,0.3)] active:scale-98 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    {isSubmitting
                      ? "Processing..."
                      : formData.dateOfBirth && calculateAge(formData.dateOfBirth) < 18
                      ? "Entry Refused (Must be 18+)"
                      : totalPrice === 0
                      ? "Claim Free Entry"
                      : `Confirm & Pay — £${totalPrice.toFixed(2)}`}
                  </button>
                </div>

                <div className="pt-4 border-t border-[rgba(126,93,47,0.15)] text-[10px] text-[#6e6255] flex flex-col gap-1.5">
                  <div className="flex items-center gap-1.5">
                    <span className="text-emerald-600 font-bold">🔒</span>
                    <span>
                      {totalPrice === 0
                        ? "100% Free Entry — No Payment Gateway Required"
                        : "256-Bit SSL Encrypted & Secure Protected Checkout"}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-emerald-600 font-bold">🎯</span>
                    <span>Random ticket numbers generated immediately upon receipt</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <WebsiteFooter />
    </div>
  );
}
