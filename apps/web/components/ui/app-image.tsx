import Image, { type ImageProps } from "next/image";
import { assetPath } from "@/lib/asset-path";

/** next/image wrapper — prefixes public asset paths with basePath (GitHub Pages). */
export default function AppImage({ src, ...props }: ImageProps) {
  const resolved =
    typeof src === "string"
      ? assetPath(src)
      : src;

  return <Image src={resolved} {...props} />;
}
