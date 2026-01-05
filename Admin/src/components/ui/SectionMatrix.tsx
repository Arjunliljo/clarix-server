"use client";

import { LucideIcon, TrendingUp, TrendingDown } from "lucide-react";

export interface MatrixItem {
  value: number | string;
  label: string;
  change: number; 
  color?: string; 
  icon?: LucideIcon; 
}

interface SectionMatrixProps {
  items: MatrixItem[];
}

export function SectionMatrix({ items }: SectionMatrixProps) {
  const formatValue = (value: number | string) => {
    if (typeof value === "number") {
      return value.toLocaleString();
    }
    return value;
  };

  const formatChange = (change: number) => {
    const sign = change >= 0 ? "+" : "";
    return `${sign}${change}%`;
  };


  const getDefaultStyle = (change: number) => {
    const isIncrease = change >= 0;
    return {
      color: isIncrease ? "#0dba85" : "#a01e1e",
      icon: isIncrease ? TrendingUp : TrendingDown,
    };
  };

  return (
    <div className="flex items-center">
      {items.map((item, index) => {
        const defaultStyle = getDefaultStyle(item.change);
        const Icon = item.icon || defaultStyle.icon;
        const color = item.color || defaultStyle.color;
        const isLast = index === items.length - 1;
        const isFirst = index === 0;

        return (
          <div key={index} className="flex items-center">
            <div
              className={`flex flex-col items-start py-[10px] rounded-[10px] w-[162px] ${
                isFirst ? "pl-0 pr-[14px]" : "px-[14px]"
              }`}
            >
              <div className="flex flex-col gap-[8px] items-start w-full">
                <div className="flex gap-[19px] items-center w-full">
                  <p className="font-semibold leading-[32px] text-[24px] text-[#364440] whitespace-nowrap">
                    {formatValue(item.value)}
                  </p>
                  <div className="flex gap-[3px] items-center">
                    <div
                      className="rounded-[6px] size-[20px] flex items-center justify-center"
                      style={{ backgroundColor: color }}
                    >
                      <Icon className="size-[14px] text-white" />
                    </div>
                    <p
                      className="font-medium leading-[32px] text-[14px] whitespace-nowrap"
                      style={{ color }}
                    >
                      {formatChange(item.change)}
                    </p>
                  </div>
                </div>
                <p className="font-medium leading-[20px] text-[14px] text-[#868f8b] w-full">
                  {item.label}
                </p>
              </div>
            </div>

            {!isLast && (
              <div className="h-[36px] w-px bg-[#aac4bc] mx-[9px] flex-shrink-0"></div>
            )}
          </div>
        );
      })}
    </div>
  );
}