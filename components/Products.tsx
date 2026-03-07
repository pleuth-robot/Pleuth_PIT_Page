import React from "react";
import PluethOperatorImg from "./images/pleuthOperatorAssistant.png";
import PluethModuloImg from "./images/sensor.jpeg";
import PleuthScanImg from "./images/pleuthscanImg.png";
import Image from "next/image";
import { Button } from "./ui/button";
import { PRODUCTS } from "@/lib/constants/products";
import type { StaticImageData } from "next/image";

const PRODUCT_IMAGES: StaticImageData[] = [
  PluethOperatorImg,
  PluethModuloImg,
  PleuthScanImg,
];

type Props = {};

function Products({}: Props) {
  return (
    <div className="content-wrap py-12 md:py-16">
      {PRODUCTS.map((product, index) => (
        <div key={product.id} className="mb-16 md:mb-24">
          <div
            className={`grid md:grid-cols-2 gap-8 md:gap-12 items-center ${product.imagePosition === "left" ? "md:grid-flow-dense" : ""}`}
          >
            <div
              className={
                product.imagePosition === "left" ? "md:col-start-2" : ""
              }
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 flex items-center justify-center bg-pleuth-accent-muted rounded-lg shrink-0">
                  <span className="text-white font-semibold text-xl">
                    {product.id}
                  </span>
                </div>
                <h2 className="text-xl md:text-3xl font-semibold text-gray-900">
                  {product.name}
                </h2>
              </div>
              <p className="text-gray-600 mb-6 text-base md:text-lg leading-relaxed">
                {product.description}
              </p>
              <Button variant="brand-outline" size="lg">
                Book Now
              </Button>
            </div>
            <div
              className={
                product.imagePosition === "left"
                  ? "md:col-start-1 md:row-start-1"
                  : ""
              }
            >
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src={PRODUCT_IMAGES[index]}
                  alt={product.name}
                  fill
                  className="object-contain"
                  priority={index === 0}
                />
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Products;
