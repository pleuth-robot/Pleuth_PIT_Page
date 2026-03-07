import * as React from "react";
import type { SVGProps } from "react";
const SvgCircuitIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1em"
    height="1em"
    fill="none"
    viewBox="0 0 176 189"
    {...props}
  >
    <g filter="url(#circuitIcon_svg__a)">
      <path
        stroke="#64B9F7"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={8}
        d="M138.81 94.5c0 31.756-22.61 57.5-50.5 57.5m50.5-57.5c0-31.756-22.61-57.5-50.5-57.5m50.5 57.5h-20.2M88.31 152c-27.89 0-50.5-25.744-50.5-57.5m50.5 57.5v-23m-50.5-34.5c0-31.756 22.61-57.5 50.5-57.5m-50.5 57.5h20.2M88.31 37v23"
      />
    </g>
    <path
      stroke="#64B9F7"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={5}
      d="M138.917 93.5c0 27.845-22.573 50.417-50.417 50.417M138.917 93.5c0-27.844-22.573-50.416-50.417-50.416M138.917 93.5H118.75M88.5 143.917c-27.844 0-50.417-22.572-50.417-50.417M88.5 143.917V123.75M38.083 93.5c0-27.844 22.573-50.416 50.417-50.416M38.083 93.5H58.25M88.5 43.084V63.25"
    />
    <defs>
      <filter
        id="circuitIcon_svg__a"
        width={174.714}
        height={188.714}
        x={0.952}
        y={0.143}
        colorInterpolationFilters="sRGB"
        filterUnits="userSpaceOnUse"
      >
        <feFlood floodOpacity={0} result="BackgroundImageFix" />
        <feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
        <feGaussianBlur
          result="effect1_foregroundBlur_468_395"
          stdDeviation={16.429}
        />
      </filter>
    </defs>
  </svg>
);
export default SvgCircuitIcon;
