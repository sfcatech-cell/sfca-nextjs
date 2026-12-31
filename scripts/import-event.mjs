import { copyFile, mkdir, stat } from "node:fs/promises";
import sharp from "sharp";

const [slot, source] = process.argv.slice(2);
if (!/^([1-9]|1[0-9]|2[0-3])$/.test(slot) || !source) {
  throw new Error('Usage: npm run event:photo -- <1-23> "path/to/photo.jpg"');
}

// Only the browser applies the hexagon mask. Keep the complete frame for the viewer.
await mkdir("public/events", { recursive: true });
const photo = sharp(source).rotate();
const meta = await photo.metadata();
for (const [suffix, size] of [["-small", 540], ["", 1800]]) {
  const file = `public/events/${slot}${suffix}.webp`;
  if (meta.format === "webp" && !meta.exif && !meta.xmp && Math.max(meta.width, meta.height) <= size
      && (await stat(source)).size <= 250_000) {
    await copyFile(source, file);
    console.log(file, "reused compressed WebP");
    continue;
  }
  const result = await photo.clone()
    .resize(size, size, { fit: "inside", withoutEnlargement: true })
    .webp({ quality: 82 })
    .toFile(file);
  console.log(file, `${result.width}×${result.height}`, `${Math.ceil(result.size / 1024)} KB`);
}
