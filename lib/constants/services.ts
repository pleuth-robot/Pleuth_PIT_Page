export interface ServiceItem {
  id: string;
  title: string;
  description: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: "01",
    title: "Pile Integrity Tester (PIT)",
    description:
      "The Pleuth::Operator_Assistant automates the pile integrity test using an interconnected kit of vibration sensors, a mobile app and an autonomous mobile robot",
  },
  {
    id: "02",
    title: "Piling construction equipment predictive maintenance",
    description:
      "The Pleuth::Operator_Assistant's vibratory sensor will gather vibratory signals of different machine joints for condition monitoring and fault detection",
  },
];
