'use client'
import Image from "next/image";
import Header from "@/components/Header";
import robotImage from "@/components/images/landingimg2.png";
import { Button } from "@/components/ui/button";
import RobotFunction from "@/components/RobotFunction";
import UseCase from "@/components/UseCase";
import ScheduleDemo from "@/components/ScheduleDemo";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="font-serif w-full flex flex-col min-h-screen">
      <Header />

      <section className="w-full flex flex-col items-center">
        <div className="content-wrap py-8 md:py-12">
          <p className="text-center text-xl md:text-3xl font-medium text-gray-900">
            Operational excellence using integrated Robotics and AI
          </p>
        </div>

        <div className="w-full">
          <Image
            src={robotImage}
            alt="hero robot"
            className="w-full object-cover"
            priority
          />
        </div>

        <div className="content-wrap py-12 md:py-16">
          <div className="flex flex-col items-center text-center">
            <h2 className="text-xl md:text-3xl font-semibold mb-6 text-gray-900">
              Unlock productivity with{" "}
              <span className="text-pleuth-primary">Advanced Automation</span>
            </h2>
            <p className="text-base font-light max-w-3xl mb-8 leading-relaxed">
              Pleuth is a robotics company optimizing project/process management workflows in hard engineering industries: Fulfillment, Construction, Oil & Gas, Manufacturing
            </p>
            <Button variant="brand" size="xl" asChild>
              <a href="/products">Explore more</a>
            </Button>
          </div>
        </div>
      </section>

      <RobotFunction />
      <UseCase />
      <ScheduleDemo />
    </main>
  );
}
