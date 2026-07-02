"use client";

import { ROAD_CAFE_WHATSAPP_LINK } from "@/lib/site-config";

export default function FloatingWhatsAppButton() {
  return (
    <a
      href={ROAD_CAFE_WHATSAPP_LINK}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contact Road Cafe on WhatsApp"
      className="fixed bottom-5 right-5 md:bottom-7 md:right-7 z-[70] group"
    >
      <span className="absolute inset-0 rounded-full bg-[#25D366]/40 animate-ping-slow" aria-hidden="true" />
      <span className="relative flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] shadow-[0_10px_30px_-8px_rgba(0,0,0,0.6)] group-hover:scale-105 transition-transform duration-300">
        <svg
          viewBox="0 0 32 32"
          className="w-7 h-7 fill-white"
          aria-hidden="true"
        >
          <path d="M16.02 3C9.4 3 4 8.4 4 15.02c0 2.36.65 4.56 1.78 6.45L4 29l7.73-1.75a12.9 12.9 0 0 0 4.29.73h.01c6.63 0 12.02-5.4 12.02-12.02C28.05 8.4 22.65 3 16.02 3zm0 21.87h-.01a10.7 10.7 0 0 1-5.46-1.5l-.39-.23-4.58 1.04 1.06-4.47-.25-.46a10.68 10.68 0 0 1-1.65-5.73c0-5.9 4.8-10.7 10.7-10.7 2.86 0 5.55 1.12 7.57 3.14a10.62 10.62 0 0 1 3.13 7.56c0 5.9-4.8 10.7-10.12 10.35zm5.86-8.02c-.32-.16-1.9-.94-2.2-1.05-.29-.11-.5-.16-.72.16-.21.32-.82 1.05-1 1.26-.19.21-.37.24-.69.08-.32-.16-1.34-.5-2.55-1.58-.94-.84-1.58-1.87-1.76-2.19-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.55.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.55-.08-.16-.72-1.74-.99-2.38-.26-.63-.53-.54-.72-.55h-.61c-.21 0-.55.08-.84.4-.29.32-1.1 1.08-1.1 2.63 0 1.55 1.13 3.05 1.29 3.26.16.21 2.22 3.39 5.38 4.76.75.32 1.34.51 1.8.66.76.24 1.44.21 1.99.13.61-.09 1.9-.78 2.16-1.53.27-.75.27-1.4.19-1.53-.08-.13-.29-.21-.61-.37z" />
        </svg>
      </span>
    </a>
  );
}
