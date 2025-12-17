import React from "react";

interface SectionHeadingProps {
  title: string;
  className?: string;
  style?: React.CSSProperties;
}

export default function SectionHeading({
  title,
  className = "",
  style,
}: SectionHeadingProps) {
  return (
    <h2
      className={`text-[48px] leading-[48px] tracking-[-0.96px] font-medium font-['Helvetica_Neue'] text-text-headline ${className} font-helvetica`}
      style={style}
    >
      {title}
    </h2>
  );
}
