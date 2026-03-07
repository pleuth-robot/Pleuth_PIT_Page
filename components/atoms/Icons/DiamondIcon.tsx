import * as React from "react";
import type { SVGProps } from "react";
const SvgDiamondIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1em"
    height="1em"
    fill="none"
    stroke={props.stroke?props.stroke:"#64B9F7"}
    viewBox="0 0 97 107"
    {...props}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={5}
      d="M25.813 14.225 48.5 27.333l22.688-13.108m-45.375 78.55V66.607L3.125 53.5m90.75 0L71.188 66.608v26.166M4.486 28.09 48.5 53.55l44.014-25.46M48.5 104.32V53.5m45.375 20.166V33.333a10.08 10.08 0 0 0-5.042-8.722L53.542 4.444a10.08 10.08 0 0 0-10.084 0L8.167 24.611a10.08 10.08 0 0 0-5.042 8.722v40.333a10.08 10.08 0 0 0 5.042 8.722l35.291 20.167a10.08 10.08 0 0 0 10.084 0l35.291-20.167a10.08 10.08 0 0 0 5.042-8.722"
    />
  </svg>
);
export default SvgDiamondIcon;
