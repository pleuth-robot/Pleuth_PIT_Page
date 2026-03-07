export type RobotFunctionIconKey = "diamond" | "circuit" | "crystal" | "cpu";

export interface RobotFunctionItem {
  title: string;
  description: string;
  icon: RobotFunctionIconKey;
}

export const ROBOT_FUNCTIONS: RobotFunctionItem[] = [
  {
    title: "Non-Destructive Testing",
    description:
      "Pleuth's focus is on Non-Destructive Testing in the hard engineering industries",
    icon: "diamond",
  },
  {
    title: "Vibratory Anomaly Detection",
    description:
      "Pleuth's accelerometer sensor: Modulo performs vibratory analysis on mechanical components for maintenance",
    icon: "circuit",
  },
  {
    title: "Structural Integrity Validation",
    description:
      "Pleuth's Scan hosts a data processing pipeline to convert vibratory signals into 3D models pre-AI model inference for industry specific structural validation",
    icon: "crystal",
  },
  {
    title: "Data Analysis & Interpretation using AI",
    description:
      "Pleuth centralizes data on standard non-destructive tests over the cloud, with the intention of creating the global go-to API plugin for each test process it automates",
    icon: "cpu",
  },
];
