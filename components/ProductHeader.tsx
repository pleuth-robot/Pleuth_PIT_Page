import React from "react";
import Navbar from "./Navbar";
import { ProductLogo } from "./atoms/Icons"; // Assuming ProductRobot is not used, removed it.
import ProductLogoImg from "./images/ProductLogo.jpg";

type Props = {};

const ProductHeader = ({ }: Props) => {
  return (
    <div className="bg-pleuth-accent-light w-full min-h-fit z-10 font-serif">
      <div className="content-wrap pt-6 pb-2">
        <Navbar product="profile" industries="" header="" usecase="" />
      </div>
      <div className="content-wrap flex flex-col-reverse md:flex-row items-center gap-6 md:gap-10 py-8 md:py-12">
        <div className="flex-1 min-w-0">
          <img src={ProductLogoImg.src} alt="Product Logo" className="w-full h-52 md:h-80 object-contain object-bottom" />
        </div>
        <div className="flex-1 flex flex-col justify-center">
          <h1 className="font-semibold text-xl md:text-3xl lg:text-4xl text-pretty max-w-2xl">
            Explore our inter-connected Robotics solutions
          </h1>
          <p className="text-base md:text-lg text-gray-700 mt-3 max-w-3xl leading-relaxed">
            Pleuth&apos;s Operator Assistant kit is designed to streamline operations and boost productivity; aiding or completely automating process/project workflows.
          </p>
        </div>
      </div>
    </div>
  );
};

ProductHeader.displayName = 'ProductHeader';

export default ProductHeader;
