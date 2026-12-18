"use client";

import Image from "next/image";
import * as React from "react";

export type LensSlide = {
  title: string;
  kicker?: string;
  caption?: string;
  image: string;
  alt?: string;
};

export type CurvedLensCarouselProps = {
  slides: LensSlide[];
  label?: React.ReactNode;
  bend?: number;
  background?: string;
  ink?: string;
  height?: string;
  className?: string;
  onChange?: (index: number) => void;
};

function wrap(index: number, length: number) {
  return length > 0 ? ((index % length) + length) % length : 0;
}

export default function CurvedLensCarousel({
  slides,
  label = "Field Atlas",
  bend = 0.55,
  background = "#0e0e10",
  ink = "#f3ede4",
  height = "620px",
  className,
  onChange,
}: CurvedLensCarouselProps) {
  const [index, setIndex] = React.useState(0);
  const [dragStart, setDragStart] = React.useState<number | null>(null);
  const [dragDelta, setDragDelta] = React.useState(0);
  const rootRef = React.useRef<HTMLDivElement>(null);

  const move = React.useCallback(
    (direction: number) => {
      setIndex((current) => {
        const next = wrap(current + direction, slides.length);
        onChange?.(next);
        return next;
      });
    },
    [slides.length, onChange],
  );

  React.useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        move(-1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        move(1);
      } else if (event.key === "Home") {
        event.preventDefault();
        setIndex(0);
        onChange?.(0);
      } else if (event.key === "End") {
        event.preventDefault();
        const lastIndex = slides.length - 1;
        setIndex(lastIndex);
        onChange?.(lastIndex);
      }
    };

    root.addEventListener("keydown", onKeyDown);
    return () => root.removeEventListener("keydown", onKeyDown);
  }, [move, onChange, slides.length]);

  if (slides.length === 0) return null;

  const slide = slides[index];
  const visualStrength = 10 + bend * 22;

  return (
    <div
      ref={rootRef}
      tabIndex={0}
      role="region"
      aria-roledescription="carousel"
      aria-label={typeof label === "string" ? label : "Image carousel"}
      className={`relative w-full overflow-hidden rounded-lg outline-none ${className ?? ""}`}
      style={{
        height,
        background,
        color: ink,
        "--carousel-ink": ink,
      } as React.CSSProperties}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(50% 42% at 50% 48%, rgba(255,240,220,.08), transparent 72%)",
        }}
      />

      <div className="absolute inset-x-0 top-0 z-20 flex items-center justify-between px-5 py-5 text-[10px] uppercase tracking-[0.22em] sm:px-10 sm:py-8">
        <b className="font-medium tracking-[0.14em] opacity-60">{label}</b>
        <span className="hidden opacity-50 sm:block">Drag to explore</span>
      </div>

      <div
        className="absolute inset-x-0 top-[62px] bottom-[190px] cursor-grab touch-pan-y select-none active:cursor-grabbing sm:top-[72px] sm:bottom-[150px]"
        style={{ perspective: "1400px" }}
        onPointerDown={(event) => {
          setDragStart(event.clientX);
          setDragDelta(0);
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerMove={(event) => {
          if (dragStart === null) return;
          setDragDelta(event.clientX - dragStart);
        }}
        onPointerUp={(event) => {
          if (dragStart === null) return;
          const distance = event.clientX - dragStart;
          if (Math.abs(distance) > 44) move(distance < 0 ? 1 : -1);
          setDragStart(null);
          setDragDelta(0);
        }}
        onPointerCancel={() => {
          setDragStart(null);
          setDragDelta(0);
        }}
      >
        {slides.map((item, itemIndex) => {
          const rawOffset = itemIndex - index;
          const offset = rawOffset - Math.round(rawOffset / slides.length) * slides.length;
          const isActive = offset === 0;
          const distance = Math.abs(offset);
          const dragInfluence = isActive ? dragDelta * 0.18 : dragDelta * 0.08;
          const left = isActive ? "50%" : offset < 0 ? "15%" : "85%";

          return (
            <button
              key={item.image}
              type="button"
              tabIndex={isActive ? 0 : -1}
              aria-label={item.alt ?? item.title}
              onClick={() => {
                if (distance === 1) {
                  setIndex(itemIndex);
                  onChange?.(itemIndex);
                }
              }}
              className={`absolute top-1/2 overflow-hidden border bg-[#17181a] transition-[left,width,transform,filter,opacity] duration-700 ease-[cubic-bezier(.22,.82,.28,1)] ${
                isActive
                  ? "w-[82vw] max-w-[520px] sm:w-[54%]"
                  : "w-[44vw] max-w-[360px] sm:w-[34%]"
              }`}
              style={{
                left,
                aspectRatio: "16 / 10",
                borderRadius: "10px",
                borderColor: isActive ? "rgba(255,255,255,.18)" : "rgba(255,255,255,.10)",
                transform:
                  `translate(-50%, -50%) translateX(${dragInfluence}px) translateZ(${isActive ? 0 : -90}px) rotateY(${isActive ? 0 : offset * -visualStrength}deg) scale(${isActive ? 1 : 0.88})`,
                filter: isActive ? "brightness(1)" : "brightness(.62) saturate(.82)",
                opacity: distance > 1 ? 0 : 1,
                pointerEvents: distance > 1 ? "none" : "auto",
                zIndex: isActive ? 10 : 5,
                boxShadow: isActive
                  ? "0 34px 90px rgba(0,0,0,.52), 0 0 0 1px rgba(255,255,255,.04) inset"
                  : "0 18px 50px rgba(0,0,0,.38)",
              }}
            >
              <Image
                src={item.image}
                alt={item.alt ?? item.title}
                fill
                draggable={false}
                sizes="(min-width: 768px) 520px, 82vw"
                className="object-contain p-1 sm:p-1.5"
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-white/[0.025]"
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 rounded-[inherit] ring-1 ring-inset ring-white/[0.03]"
              />
            </button>
          );
        })}
      </div>

      <div className="absolute bottom-[88px] left-5 z-20 max-w-[calc(100%-40px)] sm:bottom-8 sm:left-10 sm:max-w-[58%]" aria-live="polite">
        <span
          key={`kicker-${index}`}
          className="block text-[9px] uppercase tracking-[0.24em] text-white/55 sm:text-[10px]"
        >
          {slide.kicker}
        </span>
        <h2
          key={`title-${index}`}
          className="mt-2 max-w-[14ch] text-[2rem] leading-[1] text-[#f3ede4] sm:text-[3.25rem]"
          style={{ fontFamily: "ui-serif, Georgia, serif", letterSpacing: "-.02em" }}
        >
          {slide.title}
        </h2>
        {slide.caption ? (
          <p
            key={`caption-${index}`}
            className="mt-3 max-w-[34ch] text-xs leading-[1.55] text-white/70 sm:text-sm"
          >
            {slide.caption}
          </p>
        ) : null}
      </div>

      <div className="absolute bottom-5 left-5 right-5 z-20 flex items-end justify-between gap-3 sm:bottom-8 sm:right-10 sm:left-auto sm:w-[260px] sm:flex-col sm:items-end">
        <div className="flex w-[174px] gap-1.5 sm:w-[260px]" aria-label="Choose slide">
          {slides.map((item, slideIndex) => (
            <button
              key={item.image}
              type="button"
              aria-label={`Go to slide ${slideIndex + 1}: ${item.title}`}
              aria-current={slideIndex === index ? "true" : undefined}
              onClick={() => {
                setIndex(slideIndex);
                onChange?.(slideIndex);
              }}
              className="group h-7 flex-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span
                aria-hidden="true"
                className={`block h-1 w-full rounded-full transition-colors duration-500 ${
                  slideIndex === index ? "bg-[#f3ede4]" : "bg-white/20 group-hover:bg-white/40"
                }`}
              />
            </button>
          ))}
        </div>
        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            aria-label="Previous slide"
            onClick={() => move(-1)}
            className="grid size-11 place-items-center rounded-full border border-white/15 bg-white/[0.08] text-[#f3ede4] shadow-[0_12px_30px_rgba(0,0,0,.35)] backdrop-blur-md transition duration-300 hover:-translate-y-0.5 hover:border-white/30 hover:bg-white/[0.14] active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white"
          >
            <span aria-hidden="true" className="text-lg leading-none">←</span>
          </button>
          <button
            type="button"
            aria-label="Next slide"
            onClick={() => move(1)}
            className="grid size-11 place-items-center rounded-full border border-white/15 bg-white/[0.08] text-[#f3ede4] shadow-[0_12px_30px_rgba(0,0,0,.35)] backdrop-blur-md transition duration-300 hover:-translate-y-0.5 hover:border-white/30 hover:bg-white/[0.14] active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white"
          >
            <span aria-hidden="true" className="text-lg leading-none">→</span>
          </button>
        </div>
      </div>
    </div>
  );
}