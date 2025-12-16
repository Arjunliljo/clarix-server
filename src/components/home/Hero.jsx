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
    <section className="relative h-[75vh] flex flex-col overflow-hidden">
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
      {/* <div className="relative z-10 w-full max-w-7xl mx-auto px-6 py-12 flex-1 flex">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 flex flex-col gap-6">
            <div>
              <span className="px-4 py-2 bg-white/20 backdrop-blur-sm text-white text-sm rounded-full border border-white/30">
                Verified by 100K+ Students
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
              Your Dreams
              <br />
              Deserve the Right Direction
            </h1>

            <div className="bg-white rounded-2xl shadow-2xl p-6">
              <div className="flex gap-2 mb-6 border-b border-gray-200">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-4 py-2 text-sm font-medium rounded-t-lg transition-colors flex items-center gap-2 ${
                      activeTab === tab.id
                        ? "text-[#513392] border-b-2 border-[#513392] bg-[#513392]/5"
                        : "text-gray-600 hover:text-gray-900"
                    }`}
                  >
                    <span>{tab.icon}</span>
                    <span>{tab.label}</span>
                  </button>
                ))}
              </div>

              <div className="flex gap-2 mb-6">
                <div className="flex-1 relative">
                  <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                    🔍
                  </div>
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="eg: Engineering Colleges in Delhi"
                    className="w-full pl-10 pr-10 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#513392] focus:border-transparent"
                  />
                  <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 cursor-pointer">
                    🎤
                  </div>
                </div>
                <button className="px-6 py-3 bg-[#513392] text-white rounded-lg font-medium hover:bg-[#422a7a] transition-colors">
                  Search
                </button>
              </div>
              <div className="mb-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-sm font-medium text-gray-700">
                    Trending Now:
                  </span>
                  <span className="text-green-500">↑</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {trendingTags.map((tag) => (
                    <button
                      key={tag}
                      className="px-3 py-1.5 bg-gray-100 text-gray-700 text-sm rounded-full hover:bg-gray-200 transition-colors"
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-6 text-sm">
                <div className="flex items-center gap-2 text-blue-600">
                  <span>✓</span>
                  <span>UGC & AICTE Verified Data</span>
                </div>
                <div className="flex items-center gap-2 text-yellow-600">
                  <span>⭐</span>
                  <span>4.8 Avg Student Rating</span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col justify-center">
            <p className="text-white text-lg mb-6 leading-relaxed">
              Where Verified Data Meets Real Student
              <br />
              Voices
              <br />
              <br />
              Make confident education decisions with verified data, authentic
              peer reviews, scholarships, and job outcomes all in one platform
              built for Indian students.
            </p>
            <div className="flex flex-col gap-3">
              <Link
                href="/colleges"
                className="px-6 py-3 bg-[#513392] text-white rounded-lg font-medium hover:bg-[#422a7a] transition-colors flex items-center justify-between group"
              >
                <span>Start Exploring</span>
                <span className="group-hover:translate-x-1 transition-transform">
                  →
                </span>
              </Link>
              <Link
                href="/colleges"
                className="px-6 py-3 bg-white text-[#513392] rounded-lg font-medium hover:bg-gray-50 transition-colors flex items-center justify-center gap-2"
              >
                <span>🔗</span>
                <span>Compare Colleges</span>
              </Link>
            </div>
          </div>
        </div>
      </div> */}
    </section>
  );
}
