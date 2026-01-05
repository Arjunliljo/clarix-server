"use client";

import Image from "next/image";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useRouter } from "next/navigation";
export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("Email:", email, "Password:", password);
    router.push("/dashboard");
  };

  return (
    <div className="relative h-[100vh] w-full bg-[#050d0d]">
      <Image
        src="/assets/Loginbackground.png"
        alt=""
        fill
        priority
        className="object-cover"
      />

      <div className="relative z-10 flex flex-col items-center justify-center h-full gap-8">
        <div className="bg-[rgba(25,26,26,0.63)] border border-[rgba(255,255,255,0.12)] rounded-[20px] p-[30px] max-w-md w-[420px]">
          <div className="flex flex-col gap-[4.25rem]">
            <div className="flex flex-col gap-4 items-center text-center">
              <h1 className="text-[28px] leading-[48px] tracking-[-0.56px] text-white font-medium">
                Welcome Back!
              </h1>
              <p className="text-[16px] leading-5 text-[rgba(255,255,255,0.5)]">
                Please login to continue to your account.
              </p>
            </div>

            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-5 w-full"
            >
              {/* Email Field */}
              <div className="flex flex-col gap-[14px]">
                <Label className="text-[16px] leading-5 text-[rgba(255,255,255,0.5)]">
                  Email <span className="text-red-500 ml-1">*</span>
                </Label>
                <div className="flex items-center gap-[14px] rounded-[12px] border border-[rgba(255,255,255,0.18)] px-4 py-[14px] w-full">
                  <div className="w-6 h-6 rounded-md border border-[rgba(255,255,255,0.18)] flex items-center justify-center text-[12px] text-[rgba(255,255,255,0.5)] shrink-0">
                    @
                  </div>
                  <Input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    name="email"
                    required
                    className="bg-transparent border-0 outline-none text-[16px] leading-5 text-white placeholder:text-[rgba(255,255,255,0.3)] flex-1 h-auto p-0 focus-visible:ring-0 focus-visible:ring-offset-0"
                  />
                </div>
              </div>

              {/* Password Field */}
              <div className="flex flex-col gap-[14px]">
                <Label className="text-[16px] leading-5 text-[rgba(255,255,255,0.5)]">
                  Password <span className="text-red-500 ml-1">*</span>
                </Label>
                <Input
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  name="password"
                  required
                  className="w-full h-[52px] rounded-[12px] border border-[rgba(255,255,255,0.18)] bg-transparent px-4 text-[16px] leading-5 text-white placeholder:text-[rgba(255,255,255,0.3)] outline-none focus-visible:ring-2 focus-visible:ring-[rgba(255,255,255,0.18)] focus-visible:ring-offset-0"
                />
              </div>

              <button
                type="submit"
                className="mt-2 w-full h-[54px] rounded-[12px] bg-[#0dba85] border border-[#2bdea7] text-white text-[16px] leading-5 shadow-[0px_8px_6px_0px_rgba(81,51,146,0.08)] active:shadow-[inset_0px_-6px_2px_0px_#12c18b] cursor-pointer"
              >
                Login
              </button>
            </form>
          </div>
        </div>
        <div>
          <Image
            src="/assets/LoginLogo.png"
            alt="google"
            width={150}
            height={60}
          />
        </div>
      </div>
    </div>
  );
}
