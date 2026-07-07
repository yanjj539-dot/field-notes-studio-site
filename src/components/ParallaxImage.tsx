import { ComponentProps } from "react";
import { RevealImage } from "./RevealImage";

type ParallaxImageProps = ComponentProps<typeof RevealImage> & {
  depth?: number;
};

export function ParallaxImage({ depth = 1, ...props }: ParallaxImageProps) {
  return <RevealImage {...props} parallaxDepth={depth} />;
}
