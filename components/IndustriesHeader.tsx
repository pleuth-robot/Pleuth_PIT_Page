import React from 'react';
import './industriesHeader.css';
import Navbar from './Navbar';

type Props = {};

function IndustriesHeader({}: Props) {
  return (
    <div className="industry-header w-full min-h-fit font-serif bg-pleuth-primary">
      <div className="content-wrap pt-6 pb-2">
        <Navbar header="" industries="industries" product="" usecase="" />
      </div>
      <div className="content-wrap flex flex-col justify-center items-center py-16 md:py-20">
        <h1 className="text-center text-pretty text-white font-semibold text-2xl md:text-4xl lg:text-5xl max-w-4xl">
          Transforming Hard Engineering Industries with Inter-connected Robotics and AI
        </h1>
        <p className="text-center text-pretty mt-6 md:mt-8 max-w-3xl text-white/95 text-base md:text-xl leading-relaxed">
          Pleuth Robotics offers Robotics & AI as a tool for process/project management with use cases across cost management, time tracking and quality assurance
        </p>
      </div>
    </div>
  );
}

export default IndustriesHeader;
