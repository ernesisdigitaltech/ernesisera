"use client";

import { MessageCircle } from "lucide-react";

export default function WhatsAppButton() {
  // Replace with your actual WhatsApp number (country code + number, no spaces or +)
  const phoneNumber = "2348169486462"; 
  const message = "Hello Ernesisera! I'd like to discuss a project.";
  const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 bg-[#25D366] text-white rounded-full shadow-2xl hover:scale-110 hover:shadow-[#25D366]/50 transition-all duration-300 group"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle size={28} className="group-hover:animate-bounce" />
    </a>
  );
}