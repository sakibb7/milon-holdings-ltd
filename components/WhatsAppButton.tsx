"use client";

import React, { useState } from "react";

export default function WhatsAppButton() {
  const [hovered, setHovered] = useState(false);

  // Replace with your actual WhatsApp number (with country code, no + or spaces)
  const phoneNumber = "8801339338386";
  const message = encodeURIComponent("Hello! I'm interested in Milon Holdings Ltd.");

  return (
    <a
      href={`https://wa.me/${phoneNumber}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: "fixed",
        bottom: "28px",
        right: "28px",
        zIndex: 9999,
        display: "flex",
        alignItems: "center",
        gap: hovered ? "10px" : "0px",
        background: "#25D366",
        color: "#fff",
        borderRadius: "50px",
        padding: hovered ? "14px 24px 14px 16px" : "14px",
        boxShadow: "0 6px 24px rgba(37, 211, 102, 0.45)",
        textDecoration: "none",
        cursor: "pointer",
        transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
        transform: hovered ? "scale(1.05)" : "scale(1)",
        fontFamily: "var(--font-inter), sans-serif",
        fontSize: "15px",
        fontWeight: 600,
        letterSpacing: "0.2px",
        overflow: "hidden",
        whiteSpace: "nowrap" as const,
      }}
    >
      {/* WhatsApp SVG Icon */}
      <svg
        width="28"
        height="28"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ flexShrink: 0 }}
      >
        <path
          d="M16.004 2.667A13.29 13.29 0 0 0 2.72 15.95a13.19 13.19 0 0 0 1.78 6.636L2.667 29.333l6.96-1.824A13.27 13.27 0 0 0 16.004 29.3a13.317 13.317 0 0 0 0-26.633Zm0 24.266a10.88 10.88 0 0 1-5.92-1.74l-.424-.252-4.396 1.152 1.172-4.284-.276-.44a10.87 10.87 0 0 1-1.668-5.816A10.93 10.93 0 0 1 16.004 4.64a10.933 10.933 0 0 1 0 21.866v.427Zm5.996-8.18c-.328-.164-1.944-.96-2.248-1.068-.304-.112-.524-.164-.744.164-.22.328-.856 1.068-1.048 1.288-.192.22-.388.248-.716.084-.328-.164-1.388-.512-2.644-1.632-.976-.872-1.636-1.948-1.828-2.276-.192-.328-.02-.504.144-.668.148-.148.328-.388.492-.58.164-.192.22-.328.328-.548.112-.22.056-.412-.028-.58-.084-.164-.744-1.792-1.02-2.452-.268-.644-.54-.556-.744-.568h-.636c-.22 0-.576.084-.876.412-.3.328-1.148 1.124-1.148 2.74 0 1.616 1.176 3.176 1.34 3.396.164.22 2.312 3.532 5.604 4.952.784.34 1.396.54 1.872.692.788.248 1.504.212 2.072.128.632-.092 1.944-.796 2.22-1.564.272-.768.272-1.428.192-1.564-.084-.14-.304-.22-.636-.384Z"
          fill="#fff"
        />
      </svg>

      {/* Tooltip text on hover */}
      <span
        style={{
          maxWidth: hovered ? "200px" : "0px",
          opacity: hovered ? 1 : 0,
          transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
          overflow: "hidden",
          display: "inline-block",
        }}
      >
        Chat with us
      </span>
    </a>
  );
}
