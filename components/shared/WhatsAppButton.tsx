"use client";

import { MessageCircle } from "lucide-react";

interface WhatsAppButtonProps {
  floating?: boolean;
  text?: string;
  className?: string;
}

export function WhatsAppButton({
  floating = false,
  text = "Chat on WhatsApp",
  className = "",
}: WhatsAppButtonProps) {
  const phoneNumber = "971563044749";
  const defaultMessage = encodeURIComponent(
    "Hello Vibe IELTS UAE! I would like to enquire about IELTS 1-on-1 online classes and booking assistance."
  );
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${defaultMessage}`;

  if (floating) {
    return (
      <aside aria-label="WhatsApp Support">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="fixed bottom-6 right-6 z-40 flex items-center gap-2.5 px-4 py-3 bg-[#25D366] hover:bg-[#20ba59] text-white font-bold text-sm rounded-full shadow-xl transition-all hover:scale-105 group"
          aria-label="Chat with IELTS Coordinator on WhatsApp (+971 56 304 4749)"
        >
          <MessageCircle className="w-5 h-5 fill-current" />
          <span className="hidden sm:inline">WhatsApp Support</span>
        </a>
      </aside>
    );
  }

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-white font-bold text-sm shadow-md transition-all hover:scale-[1.02] ${className}`}
    >
      <MessageCircle className="w-5 h-5 fill-current" />
      <span>{text}</span>
    </a>
  );
}
