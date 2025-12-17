import * as React from "react";

type BadgeVariant = "primary" | "danger" | "subtle";

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: BadgeVariant;
  pill?: boolean;
}

const baseClasses =
  "inline-flex items-center justify-center text-[11px] leading-[14px] font-medium px-2.5 py-1 select-none whitespace-nowrap";

const variantClasses: Record<BadgeVariant, string> = {
  primary:
    "bg-[#f3ecff] text-[#513392] border border-[#e1d3ff] shadow-[0_1px_3px_rgba(0,0,0,0.04)]",
  danger:
    "bg-[#ffebe8] text-[#d93025] border border-[#ffcec4] shadow-[0_1px_3px_rgba(0,0,0,0.04)]",
  subtle:
    "bg-[#f6f7ff] text-[#767e92] border border-[#e2e4e8] shadow-[0_1px_3px_rgba(0,0,0,0.04)]",
};

export function Badge({
  variant = "primary",
  pill = true,
  className,
  children,
  ...rest
}: BadgeProps) {
  return (
    <div
      className={[
        baseClasses,
        variantClasses[variant],
        pill ? "rounded-full" : "rounded-[6px]",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...rest}
    >
      {children}
    </div>
  );
}
