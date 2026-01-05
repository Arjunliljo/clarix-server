"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/common/Button";
import { AuthRightPanel } from "@/components/common/AuthRightPanel";

// Figma image assets
const phoneFrame =
  "http://localhost:3845/assets/329f38a28c495128eb9923b7c1bea4564ffb4790.svg";
const dividerVector =
  "http://localhost:3845/assets/787832ce6135077236dc4304d3144a1256212bfc.svg";

export default function LoginPage() {
  const [mobileNumber, setMobileNumber] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement OTP request logic
    console.log("Request OTP for:", mobileNumber);
  };

  return (
    <div className="h-full flex bg-[#fcfcfc] overflow-hidden">
      {/* Left Panel - Purple Background */}
      <div className="flex-1 flex items-center justify-center px-4 py-4 lg:px-8 xl:px-16 overflow-y-auto">
        <div className="w-full max-w-[399px]">
          {/* Welcome Section */}
          <div className="mb-5 text-center lg:text-left">
            <h1 className="font-helvetica font-medium text-[36px] leading-[40px] text-[#162447] tracking-[-0.72px] mb-2">
              Welcome Back
            </h1>
            <p className="font-poppins text-[14px] leading-[18px] text-[#767e92]">
              Please login to continue to your account.
            </p>
          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-3">
            {/* Mobile Number Input */}
            <div className="space-y-2">
              <label className="block font-poppins text-[14px] leading-[18px] text-[#162447] whitespace-nowrap">
                Mobile Number
              </label>
              <div className="relative">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 flex items-center justify-center z-10">
                  <img
                    src={phoneFrame}
                    alt="Phone Icon"
                    className="w-full h-full object-contain"
                  />
                </div>
                <input
                  type="tel"
                  value={mobileNumber}
                  onChange={(e) => setMobileNumber(e.target.value)}
                  placeholder="+91 0000 0000 00"
                  className="w-full bg-white border-[0.5px] border-[#e6e8e7] rounded-[10px] px-3 pl-10 py-2.5 font-poppins text-[14px] leading-[18px] text-[#162447] placeholder:text-[#767e92] focus:outline-none focus:ring-2 focus:ring-[#513392]/20 shadow-[0px_4px_6px_0px_rgba(0,0,0,0.03)] relative"
                  style={{
                    backgroundImage:
                      "linear-gradient(rgba(35, 35, 35, 0) 0%, rgba(35, 35, 35, 0.02) 100%), linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)",
                  }}
                  required
                />
                <div className="absolute inset-0 pointer-events-none shadow-[inset_0px_-2px_1px_0px_rgba(0,0,0,0.03)] rounded-[10px]" />
              </div>
            </div>

            {/* Request OTP Button and Additional Content */}
            <div className="space-y-3">
              <Button
                type="submit"
                variant="primary"
                className=" w-full h-[48px] bg-[#513392] hover:bg-[#513392] border border-[#dbcdfb] font-poppins text-[14px] leading-[18px] text-white relative overflow-hidden shadow-[0px_6px_4px_0px_rgba(81,51,146,0.08)]"
                style={{ borderRadius: "10px" }}
              >
                <span className="relative z-10">Request OTP</span>
                <div className="absolute inset-0 pointer-events-none shadow-[inset_0px_-4px_2px_0px_#5c3ba4]" />
              </Button>

              {/* Divider */}
              <div className="flex items-center gap-[10px]">
                <div className="flex-1 h-px relative min-h-px min-w-px">
                  <img
                    src={dividerVector}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="font-poppins text-[14px] leading-[18px] text-[#767e92] whitespace-nowrap">
                  or
                </p>
                <div className="flex-1 h-px relative min-h-px min-w-px">
                  <img
                    src={dividerVector}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Clarix Sign In Section */}
              <div className="space-y-3 text-center max-w-[319px] mx-auto">
                <p className="font-helvetica text-[18px] leading-[24px] text-[#162447] tracking-[-0.36px]">
                  Clarix sign in
                </p>
                <div className="flex items-center justify-center gap-3 font-poppins text-[14px] leading-[18px] whitespace-nowrap">
                  <p className="text-[#767e92]">Not registered yet?</p>
                  <Link
                    href="/signup"
                    className="text-[#0080ff] hover:underline cursor-pointer"
                  >
                    Create an account
                  </Link>
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>
      <AuthRightPanel />
    </div>
  );
}
