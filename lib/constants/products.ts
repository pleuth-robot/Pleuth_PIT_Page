export type ImagePosition = "left" | "right";

export interface ProductItem {
  id: string;
  name: string;
  description: string;
  imagePosition: ImagePosition;
}

export const PRODUCTS: ProductItem[] = [
  {
    id: "01",
    name: "Pleuth Operator Assistant",
    description:
      "Pleuth::Operator_Assistant is an autonomous ground robot with a modular attachment of industry specific testing apparatus",
    imagePosition: "right",
  },
  {
    id: "02",
    name: "Pleuth Modulo",
    description:
      "Pleuth::Modulo is a accelerometer/vibratory sensor designed to be robot-arm picked and placed for acquisition of test signals. It transmits data gathered to the core embedded device powering its parent robot.",
    imagePosition: "left",
  },
  {
    id: "03",
    name: "Pleuth Scan",
    description:
      "Pleuth::Scan is a mobile app using API calls to an AWS hosted generative AI model for assessment and classification of pile integrity.",
    imagePosition: "right",
  },
];
