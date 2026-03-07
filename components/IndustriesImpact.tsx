import React from "react";
import construction from "./images/constructionImg.png";
import Image from "next/image";
import { INDUSTRIES_IMPACT } from "@/lib/constants/industriesImpact";
import type { StaticImageData } from "next/image";

const INDUSTRY_IMAGES: StaticImageData[] = [construction];

type Props = {};

function IndustriesImpact({}: Props) {
  return (
    <section className="w-full py-16 md:py-20">
      <div className="content-wrap">
        <h2 className="text-center text-2xl md:text-3xl font-semibold text-gray-900 mb-10">
          Industries we <span className="text-pleuth-accent">Impact</span>
        </h2>
        <div className="space-y-12">
          {INDUSTRIES_IMPACT.map((impact, index) => (
            <div
              key={impact.name}
              className="flex flex-col md:flex-row gap-8 md:gap-12 items-center"
            >
              <div className="w-full md:max-w-md shrink-0 rounded-xl overflow-hidden">
                <Image
                  src={INDUSTRY_IMAGES[index]}
                  alt={impact.name}
                  className="object-cover w-full h-64 md:h-80"
                />
              </div>
              <div className="flex flex-col flex-1 min-w-0">
                <h3 className="text-xl md:text-2xl font-semibold text-gray-900 mb-4">
                  {impact.name}
                </h3>
                <p className="text-base text-gray-600 mb-6 leading-relaxed">
                  {impact.description}
                </p>
                <div className="flex flex-wrap gap-3">
                  {impact.aspects.map((aspect, id) => (
                    <span
                      key={id}
                      className="bg-pleuth-accent-light text-gray-800 px-4 py-2 rounded-lg text-sm font-medium"
                    >
                      {aspect}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default IndustriesImpact;
