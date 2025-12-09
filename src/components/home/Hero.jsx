"use client";

import React, { useState } from "react";
import Link from "next/link";

const tabs = [
  { id: "colleges", label: "Colleges", icon: "🎓" },
  { id: "courses", label: "Courses", icon: "📚" },
  { id: "exams", label: "Exams", icon: "📝" },
  { id: "scholarships", label: "Scholarships", icon: "💰" },
  { id: "jobs", label: "Jobs", icon: "💼" },
];

const trendingTags = ["IIT Delhi", "BITS Pilani", "NIT Trichy"];

export default function Hero() {
  const [activeTab, setActiveTab] = useState("colleges");
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <section className="relative h-[70vh] flex flex-col overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-no-repeat"
          style={{
            backgroundImage:
              "url('https://marketlube-website-assets.s3.ap-south-1.amazonaws.com/clarix/hero/clarixhero.png')",
            backgroundPosition: "center 35%",
          }}
        >
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(36, 10, 92, 0.76) 0.48%, rgba(81, 51, 146, 0.00) 100%)",
            }}
          ></div>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 py-24 flex-1 flex flex-col justify-center">
        {/* Verification Badge */}
        <div className="flex justify-center mb-6">
          <span className="px-4 py-2 bg-white/20 backdrop-blur-sm text-white text-sm rounded-full border border-white/30">
            ✓ Verified by 100K+ Students
          </span>
        </div>

        {/* Main Headline */}
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white text-center mb-12 leading-tight">
          Your Dreams Deserve the Right Direction
        </h1>
      </div>
    </section>
  );
}
