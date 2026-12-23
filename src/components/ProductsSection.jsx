
"use client";

import { useState, useCallback, useMemo, useRef, useEffect } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Droplet } from "lucide-react";

const PRODUCTS = [
  { id: "500ml", label: "500ml", img: "/product/500ml.png", height: 230 },
  { id: "1l", label: "1L", img: "/product/1l2.png", height: 250 },
  { id: "2l", label: "2L", img: "/product/2l.png", height: 280 },
  { id: "5l", label: "5L", img: "/product/5l.png", height: 320 },
  { id: "20l", label: "20L", img: "/product/20l.png", height: 350 },
];

// How many extra items to render on each side for smooth transitions
const BUFFER_SIZE = 3;

export default function ProductsSection() {
  // Use a position-based approach instead of index-based
  const [centerPosition, setCenterPosition] = useState(2);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const touchStartX = useRef(null);
  const containerRef = useRef(null);
  const animatingRef = useRef(false);

  // Create a circular array of products
  const getProductAtPosition = useCallback((position) => {
    const normalizedPosition =
      ((position % PRODUCTS.length) + PRODUCTS.length) % PRODUCTS.length;
    return PRODUCTS[normalizedPosition];
  }, []);

  // Get the active product ID based on center position
  const activeProduct = getProductAtPosition(centerPosition);
  const activeIndex = PRODUCTS.findIndex((p) => p.id === activeProduct.id);

  // Generate visible positions around the center
  const visiblePositions = useMemo(() => {
    const positions = [];
    const HALF_RANGE = 3;
    for (let i = -HALF_RANGE; i <= HALF_RANGE; i++) {
      positions.push(centerPosition + i);
    }
    return positions;
  }, [centerPosition]);

  // Navigate to next/previous with smooth transition
  const goTo = useCallback((delta) => {
    if (animatingRef.current) return;

    animatingRef.current = true;
    setIsTransitioning(true);

    setCenterPosition((prev) => prev + delta);

    // Reset animation lock after transition completes
    setTimeout(() => {
      animatingRef.current = false;
      setIsTransitioning(false);
    }, 500); // Match the CSS transition duration
  }, []);

  const goPrev = useCallback(() => goTo(-1), [goTo]);
  const goNext = useCallback(() => goTo(1), [goTo]);

  // Swipe support
  const onTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const onTouchEnd = (e) => {
    if (touchStartX.current === null || animatingRef.current) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(delta) > 40) {
      delta > 0 ? goPrev() : goNext();
    }
    touchStartX.current = null;
  };

  // Render cards based on positions
  const cards = useMemo(() => {
    return visiblePositions.map((position, idx) => {
      const product = getProductAtPosition(position);
      const distance = position - centerPosition;
      const absDistance = Math.abs(distance);
      const isActive = distance === 0;

      // Coverflow transforms - preserved exactly as original
      const translateX = distance * 148;
      const scale = isActive ? 1 : Math.max(0.62, 0.86 - absDistance * 0.1);
      const translateY = isActive ? 0 : 26;
      const opacity = absDistance > 2 ? 0 : 1 - absDistance * 0.12;
      const zIndex = 10 - absDistance;
      const blur = absDistance > 1 ? "blur-[1px]" : "";

      // Determine if this card is at the edge and should be marked for recycling
      // We'll use this to ensure it's properly positioned
      const isLeftEdge = distance <= -3;
      const isRightEdge = distance >= 3;

      return (
        <button
          key={`${product.id}-${position}`}
          type="button"
          aria-label={`Show ${product.label}`}
          onClick={() => {
            if (!animatingRef.current) {
              const delta = position - centerPosition;
              if (delta !== 0) goTo(delta);
            }
          }}
          className={`absolute left-1/2 top-1/2 flex flex-col items-center transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${blur} ${
            isActive ? "cursor-default" : "cursor-pointer"
          }`}
          style={{
            transform: `translate(-50%, -50%) translate(${translateX}px, ${translateY}px) scale(${scale})`,
            opacity,
            zIndex,
            // Force re-render for edge items to ensure they don't get stuck
            ...((isLeftEdge || isRightEdge) && { willChange: "transform" }),
          }}
        >
          <div
            className="relative flex items-end justify-center"
            style={{
              width: isActive ? 260 : 170,
              height: isActive ? 340 : 240,
            }}
          >
            <div
              className="relative w-full "
              style={{ height: product.height * (isActive ? 1 : 0.72) }}
            >
              <Image
                src={product.img}
                alt={`Neruva ${product.label} water bottle`}
                fill
                sizes=""
                className="object-contain object-bottom drop-shadow-xl "
                priority={isActive}
              />
            </div>
          </div>

          {isActive ? (
            <span className="mt-5 rounded-full bg-blue-700 px-5 py-2 text-sm font-semibold tracking-wide text-white shadow-md shadow-blue-700/30">
              {product.label}
            </span>
          ) : (
            <span className="mt-4 text-sm font-semibold text-slate-800">
              {product.label}
            </span>
          )}
        </button>
      );
    });
  }, [visiblePositions, centerPosition, goTo, getProductAtPosition]);

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [goPrev, goNext]);

  // Update active index for dot indicators
  useEffect(() => {
    // We keep track internally; dots will reflect the actual active product
  }, [centerPosition]);

  return (
    <section id="products" className="relative overflow-hidden bg-gradient-to-b from-[#eef4fb] via-[#f3f8fd] to-[#eef4fb] px-6 py-24">
      {/* decorative dot grid — top left */}
     
  <Image
    src="/product/pbg.png"
    alt=""
    fill
    priority
    className="absolute inset-0 z-0 object-fill"
  />      
      {/* decorative rings — top right */}
      <div className="pointer-events-none absolute right-10 top-8 hidden flex-col items-end gap-3 opacity-60 sm:flex">
        <span className="h-3 w-3 rounded-full border-2 border-blue-300" />
        <span className="h-2 w-2 rounded-full border-2 border-blue-300" />
      </div>
      {/* decorative curved line */}
      <svg
        className="pointer-events-none absolute -left-10 top-0 hidden h-40 w-40 text-blue-200 sm:block"
        viewBox="0 0 200 200"
        fill="none"
      >
        <path
          d="M0 120C60 120 80 40 200 40"
          stroke="currentColor"
          strokeWidth="2"
        />
      </svg>

      <div className="relative mx-auto max-w-6xl">
        {/* Header */}
        <div className="text-center">
          <p className="text-xs font-bold tracking-[0.25em] text-blue-700">
            OUR PRODUCTS
          </p>
          <div className="mt-3 flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-blue-300" />
            <Droplet size={16} className="fill-blue-600 text-blue-600" />
            <span className="h-px w-8 bg-blue-300" />
          </div>
          <h2 className="font-serif text-4xl leading-[1.1] text-[#0B2540] sm:text-5xl">
            Hydration for <span className="text-blue-700">Every Need</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-slate-500 sm:text-lg">
            Premium Packaged Mineral Water in multiple sizes, crafted with
            advanced purification and balanced minerals.
          </p>
        </div>

        {/* Carousel */}
        <div
          ref={containerRef}
          className="relative mx-auto mt-4 h-[400px] max-w-4xl select-none "
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <button
            type="button"
            onClick={goPrev}
            disabled={animatingRef.current}
            aria-label="Previous product"
            className="absolute left-0 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white p-3 text-slate-600 shadow-lg shadow-slate-300/40 transition hover:-translate-x-0.5 hover:text-blue-700 hover:shadow-xl active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ArrowLeft size={20} />
          </button>

          <div className="relative h-full w-full">{cards}</div>

          <button
            type="button"
            onClick={goNext}
            disabled={animatingRef.current}
            aria-label="Next product"
            className="absolute right-0 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white p-3 text-slate-600 shadow-lg shadow-slate-300/40 transition hover:translate-x-0.5 hover:text-blue-700 hover:shadow-xl active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ArrowRight size={20} />
          </button>
        </div>

        {/* Dot indicators - now showing the actual active product */}
        <div className="mt-6 flex items-center justify-center gap-2">
          {PRODUCTS.map((product, i) => (
            <button
              key={product.id}
              type="button"
              aria-label={`Go to ${product.label}`}
              onClick={() => {
                if (!animatingRef.current) {
                  const delta = i - activeIndex;
                  if (delta !== 0) goTo(delta);
                }
              }}
              className={`h-1.5 rounded-full transition-all duration-500 ${
                i === activeIndex ? "w-6 bg-blue-700" : "w-1.5 bg-blue-200"
              }`}
            />
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <button
            type="button"
            className="group flex items-center gap-2 rounded-full bg-blue-800 px-8 py-4 text-sm font-bold tracking-wide text-white shadow-lg shadow-blue-800/30 transition hover:bg-blue-900 hover:shadow-xl active:scale-[0.98]"
          >
            VIEW SPECIFICATIONS
            <ArrowRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </button>
        </div>
      </div>
    </section>
  );
}
