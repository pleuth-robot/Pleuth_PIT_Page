import * as React from "react";
import type { SVGProps } from "react";
const SvgCpuIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1em"
    height="1em"
    fill="none"
    viewBox="0 0 123 122"
    {...props}
  >
    <path
      stroke="#64B9F7"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={5}
      d="M46.25 5.084v15.25m30.5-15.25v15.25m-30.5 81.333v15.25m30.5-15.25v15.25m25.417-71.167h15.25m-15.25 25.417h15.25M5.583 45.75h15.25M5.583 71.167h15.25M31 20.334h61c5.615 0 10.167 4.551 10.167 10.166v61c0 5.615-4.552 10.167-10.167 10.167H31c-5.615 0-10.167-4.552-10.167-10.167v-61c0-5.615 4.552-10.166 10.167-10.166M46.25 45.75h30.5v30.5h-30.5z"
    />
  </svg>
);
export default SvgCpuIcon;
