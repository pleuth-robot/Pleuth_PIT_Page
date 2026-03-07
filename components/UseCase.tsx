import React from "react";
import { Button } from "./ui/button";
import Image from "next/image";
import useImg from './images/useImg.jpeg'
import { Rectangle7 } from "./atoms/Icons";

type Props = {};

function UseCase({}: Props) {
  return (
    <section className="w-full flex flex-col py-12 md:py-16 justify-center items-center bg-pleuth-accent-light">
      <div className="content-wrap w-full">
        <p className="text-pleuth-accent font-semibold text-2xl md:text-3xl mb-6">Use Cases</p>
        <div className="flex flex-col lg:flex-row justify-between items-center gap-8">
          <div className="flex flex-col w-full lg:max-w-[50%] gap-3">
            <h2 className="text-xl md:text-2xl font-semibold text-gray-900">Pile Integrity Tester (PIT)</h2>
            <p className="text-base md:text-lg font-light text-gray-700 leading-relaxed">
              Pleuth&apos;s Operator Assistant kit automates the world standard construction non-destructive quality assurance test: the Pile Integrity Test - ASTM D5882
            </p>
            <Button variant="brand-outline" size="lg" className="hidden lg:inline-flex mt-2" asChild>
              <a href="/useCase">See more</a>
            </Button>
          </div>
          <Image
            src={useImg}
            alt="Pile Integrity Tester use case"
            className="w-full lg:max-w-[45%] h-72 md:h-96 rounded-xl object-cover shrink-0"
          />
          <Button variant="brand-outline" size="lg" className="w-full lg:hidden" asChild>
            <a href="/useCase">See more</a>
          </Button>
        </div>
      </div>
    </section>
  );
}

export default UseCase;
