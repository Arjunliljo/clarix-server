import React, { useId } from "react";

export interface StarIconProps extends React.SVGProps<SVGSVGElement> {
  width?: number | string;
  height?: number | string;
  className?: string;
}

const StarIcon = React.memo<StarIconProps>(
  ({ width = 20, height = 19, className, ...props }) => {
    const gradientId = useId();

    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width={width}
        height={height}
        viewBox="0 0 20 19"
        fill="none"
        className={className}
        {...props}
      >
        <path
          d="M9.51059 14.8L3.63272 18.0902L4.94549 11.4832L0 6.90983L6.6892 6.11672L9.51059 0L12.3319 6.11672L19.0211 6.90983L14.0757 11.4832L15.3884 18.0902L9.51059 14.8Z"
          fill={`url(#${gradientId})`}
        />
        <defs>
          <linearGradient
            id={gradientId}
            x1="6.51025"
            y1="6.5835"
            x2="15.0103"
            y2="18.0835"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#FFD966" />
            <stop offset="1" stopColor="#FFC106" />
          </linearGradient>
        </defs>
      </svg>
    );
  }
);

StarIcon.displayName = "StarIcon";

export default StarIcon;
