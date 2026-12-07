import type { MDXComponents } from "mdx/types";
import Image, { type ImageProps } from "next/image";
import { Reveal } from "@/components/Reveal";

// Components available in every case study MDX file without importing them.
const components: MDXComponents = {
  Reveal,
  Image: (props: ImageProps) => (
    // eslint-disable-next-line jsx-a11y/alt-text -- alt is required by ImageProps
    <Image sizes="(min-width: 768px) 768px, 100vw" className="rounded-xl" {...props} />
  ),
};

export function useMDXComponents(): MDXComponents {
  return components;
}
