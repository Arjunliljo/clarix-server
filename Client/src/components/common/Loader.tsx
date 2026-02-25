"use client";

import { Loader2 } from "lucide-react";

interface LoaderProps {
    className?: string; // For the loader icon
    size?: number | string; // Size of the icon
    color?: string; // Color of the icon
    fullPage?: boolean; // If true, takes full height/width and centers
    containerClassName?: string; // Additional classes for the container
    label?: string; // Optional text label below the spinner
    labelClassName?: string; // Additional classes for the label
}

const Loader = ({
    className = "",
    size = 32,
    color = "#513392",
    fullPage = false,
    containerClassName = "",
    label,
    labelClassName = ""
}: LoaderProps) => {
    const isRow = containerClassName.includes("flex-row");

    const containerStyles = fullPage
        ? "fixed inset-0 flex flex-col items-center justify-center bg-white/50 z-50 text-center"
        : `flex ${isRow ? "" : "flex-col"} justify-center items-center py-10 ${containerClassName}`;

    return (
        <div className={containerStyles}>
            <Loader2
                className={`animate-spin ${className}`}
                size={size}
                color={color}
            />
            {label && (
                <p className={`${isRow ? "ml-2" : "mt-3"} text-inherit text-sm animate-pulse ${labelClassName}`}>
                    {label}
                </p>
            )}
        </div>
    );
};

export default Loader;
