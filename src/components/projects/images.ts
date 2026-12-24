import type { StaticImageData } from "next/image";
import cerca from "@/assets/projects/cerca.jpg";
import cifar10 from "@/assets/projects/cifar-10.jpg";
import lifeExpectancy from "@/assets/projects/life-expectancy-prediction.jpg";
import mlPlayground from "@/assets/projects/ml-playground.jpg";

/** Screenshots of the live demos, keyed by project slug. Projects without one show a placeholder. */
export const projectImages: Partial<Record<string, StaticImageData>> = {
  cerca,
  "cifar-10": cifar10,
  "life-expectancy-prediction": lifeExpectancy,
  "ml-playground": mlPlayground,
};
