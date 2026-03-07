import React from "react";
import { CircuitIcon, CpuIcon, CrystalIcon, DiamondIcon } from "./atoms/Icons";
import { ROBOT_FUNCTIONS } from "@/lib/constants/robotFunctions";
import type { RobotFunctionIconKey } from "@/lib/constants/robotFunctions";

const ICON_MAP = {
  diamond: DiamondIcon,
  circuit: CircuitIcon,
  crystal: CrystalIcon,
  cpu: CpuIcon,
} as const satisfies Record<RobotFunctionIconKey, React.ComponentType<{ className?: string }>>;

type Props = {};

function RobotFunction({}: Props) {
  return (
    <section className="w-full flex flex-col items-center py-16 md:py-20">
      <div className="content-wrap w-full">
        <h2 className="font-semibold text-2xl md:text-3xl text-center text-gray-900">
          Robot Functions
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-10">
          {ROBOT_FUNCTIONS.map((item) => {
            const IconComponent = ICON_MAP[item.icon];
            return (
              <div
                key={item.title}
                className="flex flex-col justify-center items-center relative rounded-xl bg-gray-100 cursor-pointer h-[380px] md:h-[400px] group"
              >
                <div className="group-hover:opacity-35 duration-500 w-full h-full flex flex-col justify-center items-center">
                  <IconComponent className="md:h-60 h-40 w-40 md:w-60 bg-blue-100 bg-opacity-35 border border-transparent rounded-lg" />
                  <p className="mt-4 text-center w-full text-base font-medium md:text-xl">
                    {item.title}
                  </p>
                </div>
                <div className="bg-pleuth-accent duration-500 rounded-xl text-white absolute flex items-center justify-center p-6 flex-col w-full h-full opacity-0 transition group-hover:opacity-95">
                  <h3 className="text-lg md:text-2xl font-medium">{item.title}</h3>
                  <p className="mt-4 text-sm md:text-lg font-light">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default RobotFunction;
