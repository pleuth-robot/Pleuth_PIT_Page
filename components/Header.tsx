import React from "react";
import Navbar from "./Navbar";
import "./header.css";
import Hero from "./Hero";

type Props = {};

const Header: React.FC<Props> = () => {
  return (
    <header className="header bg-pleuth-primary w-full relative flex flex-col z-10 font-serif overflow-hidden">
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0"
        aria-hidden
      >
        <source
          src="https://res.cloudinary.com/dbs0p6jc9/video/upload/v1772838442/PleuthVideo_fvsfho.mp4"
          type="video/mp4"
        />
      </video>
      {/* Subtle overlay to separate content from video */}
      <div
        className="absolute inset-0 z-[1] bg-gradient-to-b from-black/50 via-black/35 to-black/65 pointer-events-none"
        aria-hidden
      />
      {/* Nav + hero share same content width; nav has comfortable padding */}
      <div className="relative z-10 flex flex-col min-h-[60vh]">
        <div className="content-wrap pt-6 pb-4 sm:pt-8 sm:pb-5 md:pt-10 md:pb-6">
          <Navbar header="header" industries="" product="" usecase="" />
        </div>
        <div className="content-wrap flex-1 flex flex-col justify-center pb-10 sm:pb-12 md:pb-14 lg:pb-16">
          <Hero />
        </div>
      </div>
    </header>
  );
};

Header.displayName = "Header";

export default Header;
