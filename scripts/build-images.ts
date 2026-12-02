/**
 * Writes the site's web-sized images into `public/images/` from the originals in
 * `resources/` (which stay out of git), and the list of illustrations into
 * `src/content/illustrations.json`. Run it after adding or changing an original:
 *
 *     vp run build:images
 */
import { copyFile, mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import { basename, extname, join } from "node:path";
import sharp from "sharp";
import { parseIllustrationsReadme } from "./illustrations-readme";

const ROOT = join(import.meta.dirname, "..");
const RESOURCES = join(ROOT, "resources");
const PUBLIC_IMAGES = join(ROOT, "public", "images");
const ILLUSTRATIONS_JSON = join(ROOT, "src", "content", "illustrations.json");

const WEBP_QUALITY = 80;
const AVIF_QUALITY = 55;
const SCREENSHOT_MAX_WIDTH = 1600;
const ILLUSTRATION_MAX_SIZE = 1600;
const ILLUSTRATION_THUMBNAIL_SIZE = 480;
const PROFILE_PHOTO_SIZE = 480;
const COVER_MAX_WIDTH = 1200;

/** Animations and pixel-sized icons are served as they are. */
const isCopiedAsIs = (fileName: string) =>
  extname(fileName) === ".gif" || fileName.includes("_icon.");

const toWebp = async (source: string, target: string, maxWidth: number) => {
  await sharp(source)
    .resize({ width: maxWidth, withoutEnlargement: true })
    .webp({ quality: WEBP_QUALITY })
    .toFile(target);
};

const webpName = (fileName: string) => `${basename(fileName, extname(fileName))}.webp`;

const buildWorkImages = async () => {
  const sourceDirectory = join(RESOURCES, "images", "works");
  const targetDirectory = join(PUBLIC_IMAGES, "works");
  await mkdir(targetDirectory, { recursive: true });
  const fileNames = (await readdir(sourceDirectory)).filter((name) => !name.startsWith("."));
  await Promise.all(
    fileNames.map((fileName) =>
      isCopiedAsIs(fileName)
        ? copyFile(join(sourceDirectory, fileName), join(targetDirectory, fileName))
        : toWebp(
            join(sourceDirectory, fileName),
            join(targetDirectory, webpName(fileName)),
            SCREENSHOT_MAX_WIDTH,
          ),
    ),
  );
  return fileNames.length;
};

const buildProfileAndCoverImages = async () => {
  await mkdir(join(PUBLIC_IMAGES, "links"), { recursive: true });
  await mkdir(join(PUBLIC_IMAGES, "blogs"), { recursive: true });
  await toWebp(
    join(RESOURCES, "images", "takuya.jpg"),
    join(PUBLIC_IMAGES, "takuya.webp"),
    PROFILE_PHOTO_SIZE,
  );
  const covers: ReadonlyArray<{ source: string; target: string }> = [
    { source: "thumbnails/devaslife.png", target: "links/devaslife.webp" },
    { source: "thumbnails/second_channel-craftzdog.jpg", target: "links/craftzdog.webp" },
    { source: "images/blogs/devas-life.jpg", target: "blogs/devas-life.webp" },
    { source: "images/blogs/teinei-ni-te-wo-nuku.jpg", target: "blogs/teinei-ni-te-wo-nuku.webp" },
  ];
  await Promise.all(
    covers.map(({ source, target }) =>
      toWebp(join(RESOURCES, source), join(PUBLIC_IMAGES, target), COVER_MAX_WIDTH),
    ),
  );
};

const buildIllustrations = async () => {
  const sourceDirectory = join(RESOURCES, "illusts");
  const targetDirectory = join(PUBLIC_IMAGES, "illustrations");
  await mkdir(targetDirectory, { recursive: true });
  const sources = parseIllustrationsReadme(
    await readFile(join(sourceDirectory, "README.md"), "utf8"),
  );
  const illustrations = await Promise.all(
    sources.map(async (illustration) => {
      const source = join(sourceDirectory, illustration.fileName);
      const large = sharp(source).resize({
        width: ILLUSTRATION_MAX_SIZE,
        height: ILLUSTRATION_MAX_SIZE,
        fit: "inside",
        withoutEnlargement: true,
      });
      const [{ width, height }] = await Promise.all([
        large
          .clone()
          .webp({ quality: WEBP_QUALITY })
          .toFile(join(targetDirectory, `${illustration.slug}.webp`)),
        large
          .clone()
          .avif({ quality: AVIF_QUALITY })
          .toFile(join(targetDirectory, `${illustration.slug}.avif`)),
        sharp(source)
          .resize(ILLUSTRATION_THUMBNAIL_SIZE, ILLUSTRATION_THUMBNAIL_SIZE, { fit: "cover" })
          .webp({ quality: WEBP_QUALITY })
          .toFile(join(targetDirectory, `${illustration.slug}-thumb.webp`)),
      ]);
      return {
        slug: illustration.slug,
        title: illustration.title,
        year: illustration.year,
        width,
        height,
      };
    }),
  );
  await writeFile(ILLUSTRATIONS_JSON, `${JSON.stringify(illustrations, null, 2)}\n`);
  return illustrations.length;
};

const [workImageCount, , illustrationCount] = await Promise.all([
  buildWorkImages(),
  buildProfileAndCoverImages(),
  buildIllustrations(),
]);
process.stdout.write(
  `Wrote ${workImageCount} work images, the profile and cover images and ${illustrationCount} illustrations.\n`,
);
