import React from "react";
import "./services.css";
import useImg from "./images/useImg.jpeg";
import pilingImg from "./images/pilingImg.jpeg";
import Image from "next/image";
import { SERVICES } from "@/lib/constants/services";
import type { StaticImageData } from "next/image";

const SERVICE_IMAGES: StaticImageData[] = [useImg, pilingImg];

type Props = {};

function Services({}: Props) {
  return (
    <section className="w-full pt-12 md:pt-16">
      <div className="content-wrap">
        {SERVICES.map((service, index) => (
          <div key={service.id} className="w-full mb-16 md:mb-24">
            <div className="flex flex-row items-center gap-4 mb-4">
              <div className="w-14 h-14 flex items-center justify-center bg-pleuth-accent-muted rounded-lg text-white font-semibold text-lg shrink-0">
                {service.id}
              </div>
              <h2 className="text-xl md:text-2xl font-semibold text-gray-900">
                {service.title}
              </h2>
            </div>

            <div className="w-full h-[60vh] md:h-[70vh] relative rounded-xl overflow-hidden">
              <Image
                src={SERVICE_IMAGES[index]}
                alt={service.title}
                fill
                className="object-cover z-0"
              />
              <div className="absolute inset-0 bg-pleuth-primary/40 z-10" />
              <div className="absolute inset-0 flex items-end content-wrap py-8 z-20">
                <p className="text-white text-base md:text-lg max-w-3xl leading-relaxed drop-shadow-md">
                  {service.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Services;
