"use client";

import Link from "next/link";
import { useRef } from "react";

const SLIDES = 3;
const PRODUCTS_PER_SLIDE = 6;

export default function ProductCarousel() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    const slideWidth = scrollRef.current.offsetWidth;
    const scrollAmount = direction === "left" ? -slideWidth : slideWidth;
    scrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
  };

  const ChevronLeft = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="m15 18-6-6 6-6" />
    </svg>
  );
  const ChevronRight = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="m9 18 6-6-6-6" />
    </svg>
  );

  return (
    <section className="w-full py-16">
      <header className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="mb-1 text-xs font-medium uppercase tracking-widest text-zinc-400">
            Featured
          </p>
          <h2 className="text-2xl font-semibold tracking-tight text-zinc-900">
            Our Products
          </h2>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex overflow-hidden rounded-lg border border-zinc-200 bg-white">
            <button
              type="button"
              onClick={() => scroll("left")}
              className="flex h-11 w-11 items-center justify-center text-zinc-500 transition-colors hover:bg-zinc-50 hover:text-zinc-900"
              aria-label="Previous products"
            >
              <ChevronLeft />
            </button>
            <div className="w-px bg-zinc-200" />
            <button
              type="button"
              onClick={() => scroll("right")}
              className="flex h-11 w-11 items-center justify-center text-zinc-500 transition-colors hover:bg-zinc-50 hover:text-zinc-900"
              aria-label="Next products"
            >
              <ChevronRight />
            </button>
          </div>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-sm font-medium text-zinc-600 underline underline-offset-2 transition-colors hover:text-zinc-900"
          >
            View all
            <ChevronRight />
          </Link>
        </div>
      </header>
      <div
        ref={scrollRef}
        className="flex overflow-x-auto snap-x snap-mandatory scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {Array.from({ length: SLIDES }).map((_, slideIndex) => (
          <div
            key={slideIndex}
            className="min-w-full shrink-0 snap-start snap-always px-2"
          >
            <div className="grid w-full grid-cols-3 grid-rows-2 gap-4">
              {Array.from({ length: PRODUCTS_PER_SLIDE }).map((_, i) => (
                <div
                  key={i}
                  className="h-50 w-auto rounded-xl border border-zinc-200 bg-zinc-50"
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
