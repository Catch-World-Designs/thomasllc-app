import data from "./image-focus.json";

/**
 * Focal point of a photo, as fractions (0 to 1) of the image:
 * - x / y: the point that should sit in the CENTRE of its frame (face, building, ...)
 * - face:  optional [x1, y1, x2, y2] box that must never be cropped
 * - w / h: natural pixel size (used to compute the crop exactly)
 */
export type ImageFocus = {
  w: number;
  h: number;
  x: number;
  y: number;
  face?: [number, number, number, number];
};

const registry = data as unknown as Record<string, ImageFocus>;

export function getImageFocus(src: string): ImageFocus | undefined {
  return registry[src.split("?")[0]];
}
