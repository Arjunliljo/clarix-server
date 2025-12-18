import { Button } from "@/components/common/Button";
import {
  ArrowRightIcon,
  LocationIcon,
  LoveIcon,
} from "@/components/common/Icons";
import Image from "next/image";

type HeroAction = {
  label: string;
  variant: "primary" | "outline";
  withArrow?: boolean;
};

type HeroBadge = {
  label: string;
};

const HERO_ACTIONS: HeroAction[] = [
  { label: "Apply Now", variant: "primary", withArrow: true },
  { label: "Add to Compare", variant: "outline" },
];

const HERO_BADGES: HeroBadge[] = [
  { label: "NAAC A+" },
  { label: "NIRF Rank 45" },
  { label: "AICTE Approved" },
  { label: "Clarix Approved" },
  { label: "2025 Admissions" },
];

export default function HeroSection() {
  return (
    <div
      style={{ backgroundImage: "url('/college-details-bg.png')" }}
      className="w-full h-[35rem] bg-cover bg-center relative flex items-center justify-center"
    >
      <div className="bg-white bg-opacity-50  absolute bottom-[-90px] rounded-lg p-4 w-fit">
        <div className="flex items-center gap-2">
          <Image
            src="/Dummy_College_Logo.png"
            alt="College Details"
            width={100}
            height={100}
          />
          <div className="flex-1 flex flex-col gap-4">
            <div className="flex items-center gap-2 justify-between">
              <div>
                <h1 className="text-black text-[24px] leading-[28px] font-bold">
                  MIT College of Engineering
                </h1>
                <span className="flex items-center gap-2">
                  <LocationIcon width={16} height={16} fill="gray" /> Mumbai,
                  Maharashtra
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="md">
                  <LoveIcon width={16} height={16} fill="currentColor" />{" "}
                  Wishlist
                </Button>
                <Button variant="outline" size="md">
                  <LocationIcon width={16} height={16} fill="currentColor" />{" "}
                  Share
                </Button>
                {/* review section */}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {HERO_BADGES.map((badge) => (
                <Button key={badge.label} variant="outline" size="md">
                  {badge.label}
                </Button>
              ))}
            </div>

            <div className="flex items-center gap-[14px]">
              {HERO_ACTIONS.map((action) => (
                <Button
                  key={action.label}
                  variant={action.variant}
                  size="md"
                  className={`flex ${
                    action.variant === "primary"
                      ? "items-center gap-[24px]"
                      : "justify-center"
                  }`}
                >
                  {action.label}
                  {action.withArrow && (
                    <ArrowRightIcon width={16} height={16} />
                  )}
                </Button>
              ))}
              <div>
                <span className="flex items-center gap-2 text-[var(--primary-color)]">
                  Download Brochure{" "}
                  <ArrowRightIcon width={16} height={16} fill="currentColor" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
