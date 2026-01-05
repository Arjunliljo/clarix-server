"use client";

import { TrendingUp, TrendingDown } from "lucide-react";

export interface MatrixItem {
  value: number | string;
  label: string;
  change: number; // percentage change (can be positive or negative)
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

  // Determine color and icon based on increase/decrease
  const getChangeStyle = (change: number) => {
    const isIncrease = change >= 0;
    return {
      color: isIncrease ? "#0dba85" : "#a01e1e", // Green for increase, Red for decrease
      icon: isIncrease ? TrendingUp : TrendingDown,
    };
  };

  return (
    <div className="flex items-center gap-0">
      {items.map((item, index) => {
        const { color, icon: Icon } = getChangeStyle(item.change);
        const isLast = index === items.length - 1;

        return (
          <div key={index} className="flex items-center">
            {/* Matrix Card */}
            <div className="flex flex-col items-start pl-0 pr-3.5 py-2.5 rounded-[10px] w-[162px]">
              <div className="flex flex-col gap-2 items-start w-full">
                {/* Value and Change Row */}
                <div className="flex gap-[19px] items-center w-full">
                  <p className="font-semibold leading-8 text-2xl text-[#364440] whitespace-nowrap">
                    {formatValue(item.value)}
                  </p>
                  <div className="flex gap-0.5 items-center">
                    <div
                      className="rounded-md size-5 flex items-center justify-center"
                      style={{ backgroundColor: color }}
                    >
                      <Icon className="size-3.5 text-white" />
                    </div>
                    <p
                      className="font-medium leading-8 text-sm whitespace-nowrap"
                      style={{ color }}
                    >
                      {formatChange(item.change)}
                    </p>
                  </div>
                </div>
                {/* Label */}
                <p className="font-medium leading-5 text-sm text-[#868f8b] w-full">
                  {item.label}
                </p>
              </div>
            </div>

            {/* Divider */}
            {!isLast && (
              <div className="h-9 w-px bg-[#aac4bc] mx-2.5 flex-shrink-0"></div>
            )}
          </div>
        );
      })}
    </div>
  );
}