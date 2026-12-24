import type { StaticImageData } from "next/image";
import cerca from "@/assets/projects/cerca.jpg";
import cifar10 from "@/assets/projects/cifar-10.jpg";
import mlPlayground from "@/assets/projects/ml-playground.jpg";

/** Screenshots of the live demos, keyed by project slug. Projects without a demo have none. */
export const projectImages: Partial<Record<string, StaticImageData>> = {
  cerca,
  "cifar-10": cifar10,
  "ml-playground": mlPlayground,
};
