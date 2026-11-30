"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import WebsiteNavbar from "../../components/website/layout/WebsiteNavbar";
import WebsiteFooter from "../../components/website/layout/WebsiteFooter";
import { useBasket, BasketItem } from "../../features/basket/BasketContext";
import { toast } from "sonner";

interface BasketQuantityControlProps {
  item: BasketItem;
  remaining: number;
  updateQuantity: (raffleId: string, quantity: number) => void;
}

function BasketQuantityControl({
  item,
  remaining,
  updateQuantity,
}: BasketQuantityControlProps) {
  const minAllowed = item.minTickets && item.minTickets > 0 ? item.minTickets : 1;
  const maxPerPerson = item.maxTickets && item.maxTickets > 0 ? item.maxTickets : Infinity;
  const maxAllowed = Math.min(remaining, maxPerPerson);

  const [inputValue, setInputValue] = useState<string>(String(item.quantity));
  const [prevQuantity, setPrevQuantity] = useState<number>(item.quantity);
  const [isFocused, setIsFocused] = useState(false);
  const debounceTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Sync internal state with context quantity when not focused/typing
  if (item.quantity !== prevQuantity) {
    setPrevQuantity(item.quantity);
    if (!isFocused) {
      setInputValue(String(item.quantity));
    }
  }

  useEffect(() => {
    return () => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }
    };
  }, []);

  const commitValue = (valToCommit: string) => {
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
      debounceTimerRef.current = null;
    }

    const parsed = parseInt(valToCommit, 10);

    if (isNaN(parsed) || parsed < minAllowed) {
      if (!isNaN(parsed) && parsed < minAllowed && parsed > 0) {
        toast.error(`Minimum ${minAllowed} tickets required for "${item.title}"`);
      }
      setInputValue(String(item.quantity));
      return;
    }

    if (parsed > maxAllowed) {
      if (item.maxTickets && maxAllowed === item.maxTickets) {
        toast.error(`Maximum ticket limit is ${item.maxTickets} for "${item.title}"`);
      } else {
        toast.error(`Only ${remaining} tickets left for "${item.title}"`);
      }
      setInputValue(String(maxAllowed));
      if (item.quantity !== maxAllowed) {
        updateQuantity(item.raffleId, maxAllowed);
      }
      return;
    }

    setInputValue(String(parsed));
    if (item.quantity !== parsed) {
      updateQuantity(item.raffleId, parsed);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.trim();
    // Allow empty string or digits only
    if (raw !== "" && !/^\d+$/.test(raw)) return;

    setInputValue(raw);

    // If valid number within bounds, auto-commit with debounce so total updates smoothly
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }

    if (raw !== "") {
      const parsed = parseInt(raw, 10);
      if (!isNaN(parsed) && parsed >= minAllowed && parsed <= maxAllowed) {
        debounceTimerRef.current = setTimeout(() => {
          if (parsed !== item.quantity) {
            updateQuantity(item.raffleId, parsed);
          }
        }, 500);
      }
    }
  };

  const handleBlur = () => {
    setIsFocused(false);
    commitValue(inputValue);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      e.currentTarget.blur();
    }
  };

  const handleIncrement = () => {
    if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);
    const parsed = parseInt(inputValue, 10);
    const base = isNaN(parsed) ? item.quantity : parsed;
    const next = Math.min(base + 1, maxAllowed);
    setInputValue(String(next));
    updateQuantity(item.raffleId, next);
  };

  const handleDecrement = () => {
    if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);
    const parsed = parseInt(inputValue, 10);
    const base = isNaN(parsed) ? item.quantity : parsed;
    const next = Math.max(base - 1, minAllowed);
    setInputValue(String(next));
    updateQuantity(item.raffleId, next);
  };

  const currentNum = parseInt(inputValue, 10);
  const effectiveQty = isNaN(currentNum) ? item.quantity : currentNum;
  const isDecrementDisabled = effectiveQty <= minAllowed;
  const isIncrementDisabled = effectiveQty >= maxAllowed;

  return (
    <div className="flex items-center border border-[rgba(126,93,47,0.25)] rounded-xl overflow-hidden h-9 bg-white shadow-sm">
      <button
        type="button"
        onClick={handleDecrement}
        disabled={isDecrementDisabled}
        className="w-8 h-full flex items-center justify-center text-[#1a1510] font-bold hover:bg-[#fbf9f5] transition-colors cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed select-none"
        aria-label="Decrease quantity"
      >
        -
      </button>

      <input
        type="text"
        inputMode="numeric"
        pattern="[0-9]*"
        value={inputValue}
        onChange={handleChange}
        onFocus={(e) => {
          setIsFocused(true);
          e.target.select();
        }}
        onBlur={handleBlur}
        onKeyDown={handleKeyDown}
        className="w-12 sm:w-14 h-full text-center font-heading font-bold text-xs text-[#1a1510] border-x border-[rgba(126,93,47,0.18)] bg-transparent focus:outline-none focus:bg-[#fbf9f5] transition-colors tabular-nums"
        aria-label={`Quantity for ${item.title}`}
      />

      <button
        type="button"
        onClick={handleIncrement}
        disabled={isIncrementDisabled}
        className="w-8 h-full flex items-center justify-center text-[#1a1510] font-bold hover:bg-[#fbf9f5] transition-colors cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed select-none"
        aria-label="Increase quantity"
      >
        +
      </button>
    </div>
  );
}

export default function BasketPage() {
  const {
    items,
    itemCount,
    totalTickets,
    totalPrice,
    updateQuantity,
    removeItem,
    clearBasket,
    isInitialized,
  } = useBasket();

  return (
    <div className="wedding-page min-h-screen flex flex-col bg-white text-[#1a1510] selection:bg-[#94632F] selection:text-white">
      <WebsiteNavbar />

      <main className="flex-1 pt-28 pb-20 bg-white">
        <div className="container-custom max-w-5xl mx-auto px-4 sm:px-6">
          {/* Header Title */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-6 border-b border-[rgba(126,93,47,0.15)]">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#fbf9f5] border border-[rgba(126,93,47,0.25)] text-[10px] font-heading font-bold uppercase tracking-widest text-[#8d632b] mb-2 shadow-xs">
                <span className="w-1.5 h-1.5 rounded-full bg-[#8d632b] animate-pulse" />
                SECURE WEDDING CHECKOUT
              </div>
              <h1 className="font-['Georgia',serif] font-normal text-2xl sm:text-3xl text-[#1a1510] tracking-tight">
                Your Basket
              </h1>
              <p className="font-sans text-xs text-[#6e6255] mt-1">
                Review your competition entries before proceeding to secure checkout.
              </p>
            </div>

            {items.length > 0 && (
              <button
                type="button"
                onClick={clearBasket}
                className="self-start sm:self-auto text-xs font-sans font-bold text-[#8d632b] hover:text-[#b8843d] uppercase tracking-wider transition-colors cursor-pointer"
              >
                Clear Entire Basket
              </button>
            )}
          </div>

          {!isInitialized ? (
            <div className="bg-white border border-[rgba(126,93,47,0.18)] rounded-2xl p-12 text-center shadow-[0_4px_20px_rgba(0,0,0,0.05)]">
              <div className="w-8 h-8 border-3 border-[#8d632b] border-t-transparent rounded-full animate-spin mx-auto mb-3" />
              <p className="font-sans text-xs text-[#6e6255]">Loading your basket...</p>
            </div>
          ) : items.length === 0 ? (
            /* Empty State */
            <div className="bg-white border border-[rgba(126,93,47,0.18)] rounded-2xl p-12 text-center shadow-[0_4px_20px_rgba(0,0,0,0.05)] flex flex-col items-center">
              <div className="w-16 h-16 rounded-2xl bg-[#fbf9f5] border border-[rgba(126,93,47,0.2)] flex items-center justify-center text-[#8d632b] mb-4 shadow-sm">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.8}
                  stroke="currentColor"
                  className="w-8 h-8"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007z"
                  />
                </svg>
              </div>
              <h2 className="font-['Georgia',serif] font-normal text-xl text-[#1a1510] tracking-normal mb-2">
                Your basket is empty
              </h2>
              <p className="font-sans text-xs text-[#6e6255] max-w-md mb-6 leading-relaxed">
                You haven&apos;t added any competition entries yet. Browse active competitions and win luxury wedding packages, designer bridal wear &amp; dream honeymoons!
              </p>
              <Link
                href="/live-raffles"
                className="btn-racing-red px-7 py-3.5 rounded-xl font-heading font-black text-xs uppercase tracking-wider text-white shadow-[0_4px_14px_rgba(141,99,43,0.3)] active:scale-98 transition-all"
              >
                Browse Live Competitions →
              </Link>
            </div>
          ) : (
            /* Active Basket Grid */
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Items List */}
              <div className="lg:col-span-8 flex flex-col gap-4">
                {items.map((item) => {
                  const remaining = Math.max(0, item.totalTickets - item.ticketsSold);
                  const itemSubtotal = item.quantity * item.pricePerTicket;

                  return (
                    <div
                      key={item.raffleId}
                      className="bg-white border border-[rgba(126,93,47,0.18)] rounded-2xl p-4 sm:p-5 shadow-[0_4px_20px_rgba(0,0,0,0.05)] flex flex-col sm:flex-row items-start sm:items-center gap-4 transition-all hover:border-[#8d632b]/40"
                    >
                      {/* Image Thumbnail */}
                      <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden bg-[#fbf9f5] shrink-0 border border-[rgba(126,93,47,0.18)]">
                        <Image
                          src={item.image || "https://placehold.co/400x300/12141C/FF1E27?text=Draw"}
                          alt={item.title}
                          fill
                          unoptimized
                          className="object-cover"
                        />
                      </div>

                      {/* Details */}
                      <div className="flex-1 min-w-0">
                        {item.category && (
                          <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#fbf9f5] border border-[rgba(126,93,47,0.25)] text-[#8d632b] font-sans font-bold text-[9px] uppercase tracking-wider mb-1">
                            {item.category}
                          </span>
                        )}
                        <Link
                          href={`/live-raffles/${item.slug}`}
                          className="font-['Georgia',serif] font-normal text-sm sm:text-base text-[#1a1510] hover:text-[#8d632b] line-clamp-1 transition-colors block"
                        >
                          {item.title}
                        </Link>
                        <p className="font-sans text-xs text-[#6e6255] mt-0.5">
                          £{item.pricePerTicket.toFixed(2)} per ticket
                        </p>
                        {item.maxTickets && (
                          <span className="font-sans text-[10px] text-[#6e6255] block mt-0.5">
                            Max {item.maxTickets} tickets per person
                          </span>
                        )}
                        {remaining < 20 && (
                          <span className="font-sans text-[10px] text-amber-600 font-semibold block">
                            Only {remaining} left!
                          </span>
                        )}
                      </div>

                      {/* Quantity Selector */}
                      <div className="flex items-center gap-3 shrink-0 self-end sm:self-center">
                        <BasketQuantityControl
                          item={item}
                          remaining={remaining}
                          updateQuantity={updateQuantity}
                        />

                        {/* Price Subtotal */}
                        <div className="text-right min-w-[70px]">
                          <span className="font-['Georgia',serif] font-bold text-sm text-[#8d632b] block">
                            £{itemSubtotal.toFixed(2)}
                          </span>
                          <span className="text-[10px] font-sans text-[#6e6255]">
                            ({item.quantity} {item.quantity === 1 ? "ticket" : "tickets"})
                          </span>
                        </div>

                        {/* Remove Action */}
                        <button
                          type="button"
                          onClick={() => removeItem(item.raffleId)}
                          className="p-1.5 text-[#6e6255] hover:text-[#8d632b] transition-colors cursor-pointer rounded-lg hover:bg-[#fbf9f5]"
                          aria-label={`Remove ${item.title} from basket`}
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth={2}
                            stroke="currentColor"
                            className="w-4 h-4"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"
                            />
                          </svg>
                        </button>
                      </div>
                    </div>
                  );
                })}

                {/* Continue Shopping Link */}
                <div className="pt-2">
                  <Link
                    href="/live-raffles"
                    className="inline-flex items-center gap-1.5 text-xs font-sans font-bold text-[#8d632b] hover:text-[#b8843d] uppercase tracking-wider"
                  >
                    ← Continue exploring competitions
                  </Link>
                </div>
              </div>

              {/* Order Summary Sidebar */}
              <div className="lg:col-span-4 bg-[#fbf9f5] border border-[rgba(126,93,47,0.18)] rounded-2xl p-6 shadow-md sticky top-24">
                <h3 className="font-['Georgia',serif] font-normal text-base text-[#1a1510] pb-3 border-b border-[rgba(126,93,47,0.15)] mb-4">
                  Basket Summary
                </h3>

                <div className="flex flex-col gap-3 text-xs font-sans">
                  <div className="flex items-center justify-between text-[#6e6255]">
                    <span>Active Competitions</span>
                    <span className="font-semibold text-[#1a1510]">{itemCount}</span>
                  </div>
                  <div className="flex items-center justify-between text-[#6e6255]">
                    <span>Total Ticket Entries</span>
                    <span className="font-semibold text-[#1a1510]">{totalTickets}</span>
                  </div>
                  <div className="flex items-center justify-between text-[#6e6255]">
                    <span>Delivery &amp; Shipping</span>
                    <span className="font-bold text-emerald-600">FREE TRACKED</span>
                  </div>
                  <div className="pt-3 border-t border-[rgba(126,93,47,0.15)] flex items-center justify-between">
                    <span className="font-sans font-bold text-sm text-[#1a1510] uppercase tracking-wide">
                      Total Payable
                    </span>
                    <span className="font-['Georgia',serif] font-bold text-2xl text-[#8d632b]">
                      £{totalPrice.toFixed(2)}
                    </span>
                  </div>
                </div>

                <Link
                  href="/checkout"
                  className="mt-6 w-full h-12 rounded-xl btn-racing-red font-heading font-black text-xs uppercase tracking-wider text-white shadow-[0_4px_14px_rgba(141,99,43,0.3)] active:scale-98 flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  <span>Proceed to Checkout</span>
                  <span>→</span>
                </Link>

                <div className="mt-4 pt-4 border-t border-[rgba(126,93,47,0.15)] flex flex-col gap-2 text-[10px] text-[#6e6255]">
                  <div className="flex items-center gap-1.5">
                    <span className="text-emerald-600 font-bold">✓</span>
                    <span>100% fair and transparent certified draws</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-emerald-600 font-bold">✓</span>
                    <span>Automated ticket number assignment</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-emerald-600 font-bold">✓</span>
                    <span>Instant win prize notifications</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      <WebsiteFooter />
    </div>
  );
}
