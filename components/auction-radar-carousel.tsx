"use client";

import Image from "next/image";
import { useState } from "react";

export type AuctionRadarScreenshot = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
};

const galleryDetails = [
  {
    title: "Product Overview",
    caption: "The product workflow and value proposition at a glance.",
  },
  {
    title: "Saved Searches",
    caption: "Monitor listings through a focused dashboard for repeat searches.",
  },
  {
    title: "Tracked Listings",
    caption: "Review filtered auctions and tracked listing activity in one place.",
  },
  {
    title: "Search Setup",
    caption: "Create precise alerts with filters and saved-search configuration.",
  },
  {
    title: "Pricing Plans",
    caption: "Compare subscription options and feature access through Stripe.",
  },
];

export function AuctionRadarGallery({
  screenshots,
}: {
  screenshots: AuctionRadarScreenshot[];
}) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="mt-6 flex h-[280px] w-full min-w-0 gap-2 sm:h-[360px] lg:h-[420px]">
      {screenshots.map((screenshot, index) => {
        const detail = galleryDetails[index] ?? {
          title: screenshot.caption,
          caption: "Auction Radar product interface.",
        };
        const isActive = index === activeIndex;

        return (
          <button
            key={screenshot.src}
            type="button"
            onMouseEnter={() => setActiveIndex(index)}
            onFocus={() => setActiveIndex(index)}
            onClick={() => {
              setActiveIndex(index);
              if (isActive) {
                window.open(screenshot.src, "_blank", "noopener,noreferrer");
              }
            }}
            aria-label={`View ${detail.title}: ${detail.caption}`}
            aria-pressed={isActive}
            className={`group relative min-w-0 overflow-hidden rounded-lg border bg-[#111214] text-left shadow-[0_18px_50px_rgba(0,0,0,.22)] transition-[flex-basis,flex-grow,border-color] duration-500 ease-out focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring ${
              isActive
                ? "flex-[5] border-white/20"
                : "flex-[1] border-white/10 hover:border-white/20"
            }`}
          >
            <Image
              src={screenshot.src}
              alt={screenshot.alt}
              width={screenshot.width}
              height={screenshot.height}
              sizes={isActive ? "(min-width: 1024px) 52vw, (min-width: 640px) 70vw, 78vw" : "(min-width: 1024px) 12vw, (min-width: 640px) 16vw, 14vw"}
              className={`h-full w-full object-cover object-top transition duration-700 ${
                isActive ? "opacity-100" : "opacity-65 grayscale-[20%] group-hover:opacity-90"
              }`}
            />
            <span className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" aria-hidden="true" />
            <span
              className={`absolute bottom-0 left-0 z-10 w-full transition-all duration-500 ${
                isActive ? "translate-y-0 p-4 opacity-100 sm:p-5" : "translate-y-3 px-3 pb-4 opacity-0 sm:px-4"
              }`}
            >
              <span className="block max-w-md font-serif text-base font-semibold leading-tight text-white sm:text-xl">
                {detail.title}
              </span>
              <span className="mt-1.5 hidden max-w-md text-xs leading-5 text-white/75 sm:block">
                {detail.caption}
              </span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
