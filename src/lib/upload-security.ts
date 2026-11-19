import path from "node:path";

const typeExtensions: Record<string, string> = {
  "application/pdf": ".pdf",
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
  "image/avif": ".avif",
};

export function safeOriginalName(value: string) {
  return path.basename(value)
    .replace(/[\u0000-\u001f\u007f<>:"/\\|?*]/g, "_")
    .slice(0, 180) || "upload";
}

export function extensionForType(type: string) {
  return typeExtensions[type] || null;
}

export function fileSignatureMatches(type: string, bytes: Uint8Array) {
  if (type === "application/pdf") {
    return bytes.length >= 5 && Buffer.from(bytes.subarray(0, 5)).toString("ascii") === "%PDF-";
  }
  if (type === "image/jpeg") {
    return bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
  }
  if (type === "image/png") {
    const signature = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
    return bytes.length >= signature.length && signature.every((value, index) => bytes[index] === value);
  }
  if (type === "image/webp") {
    return bytes.length >= 12 &&
      Buffer.from(bytes.subarray(0, 4)).toString("ascii") === "RIFF" &&
      Buffer.from(bytes.subarray(8, 12)).toString("ascii") === "WEBP";
  }
  if (type === "image/avif") {
    if (bytes.length < 12 || Buffer.from(bytes.subarray(4, 8)).toString("ascii") !== "ftyp") return false;
    const brand = Buffer.from(bytes.subarray(8, 12)).toString("ascii");
    return brand === "avif" || brand === "avis";
  }
  return false;
}

export function resolveInside(baseDirectory: string, fileName: string) {
  if (!/^[a-f0-9-]{36}\.(pdf|jpg|png|webp|avif)$/i.test(fileName)) return null;
  const base = path.resolve(baseDirectory);
  const resolved = path.resolve(base, fileName);
  return resolved.startsWith(`${base}${path.sep}`) ? resolved : null;
}
