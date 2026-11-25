import Image, { type ImageProps } from "next/image";
import type { CSSProperties } from "react";
import { getImageFocus } from "@/lib/image-focus";

type FocalImageProps = Omit<ImageProps, "fill" | "width" | "height">;

/**
 * A cropped ("cover") image that keeps its main subject in the centre of the frame
 * at every screen size.
 *
 * Use it for every image that fills a box (what used to be `<Image fill />`). It looks
 * up the image in src/lib/image-focus.json and positions it with pure CSS (see
 * `img[data-focal]` in globals.css), so there is no JavaScript and no layout shift.
 *
 * - New image? Add it to src/lib/image-focus.json, then run `npm run check:images`.
 * - Need the subject off-centre (for example text sits on the left)? Set `--ax` / `--ay`
 *   (0 to 1, default 0.5) on the image in CSS: where in the frame the subject should land.
 */
export function FocalImage({ src, ...props }: FocalImageProps) {
  const path = typeof src === "string" ? src : "";
  const focus = path ? getImageFocus(path) : undefined;

  if (!focus) {
    // Not registered (for example a photo uploaded in the dashboard): safe default that
    // favours the upper part of the picture, where faces normally are.
    return (
      <span className="focal-frame">
        <Image {...props} src={src} fill style={{ objectFit: "cover", objectPosition: "50% 30%" }} />
      </span>
    );
  }

  const style = {
    "--fx": focus.x,
    "--fy": focus.y,
    "--ar": focus.w / focus.h,
  } as CSSProperties;

  return (
    <span className="focal-frame">
      <Image {...props} src={src} fill data-focal="" style={style} />
    </span>
  );
}
