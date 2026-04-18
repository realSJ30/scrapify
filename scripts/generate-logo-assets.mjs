import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const rootDir = process.cwd();
const brandDir = path.join(rootDir, "public", "brand");
const pngDir = path.join(brandDir, "png");
const appDir = path.join(rootDir, "app");
const sizes = [16, 32, 64, 128, 256, 512];

const palette = {
  slate950: "#0f172a",
  slate900: "#111827",
  slate50: "#f8fafc",
};

function buildBrowserSearchIconSvg({
  stroke = palette.slate950,
}) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-labelledby="title desc" role="img">
  <title>Scrapify icon</title>
  <desc>A simple browser outline with a magnifying glass.</desc>
  <rect x="10" y="12" width="34" height="28" rx="8" stroke="${stroke}" stroke-width="3.5"/>
  <path d="M10 21H44" stroke="${stroke}" stroke-width="3.5" stroke-linecap="round"/>
  <circle cx="41" cy="40" r="9" stroke="${stroke}" stroke-width="3.5"/>
  <path d="M47.5 46.5L54 53" stroke="${stroke}" stroke-width="3.5" stroke-linecap="round"/>
</svg>
`;
}

function buildLogoSvg({
  textColor,
  iconSvg,
}) {
  const iconContent = iconSvg
    .replace(/<\?xml[\s\S]*?\?>\s*/u, "")
    .replace(/<\/?svg[^>]*>/gu, "")
    .trim();

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg width="560" height="160" viewBox="0 0 560 160" fill="none" xmlns="http://www.w3.org/2000/svg" aria-labelledby="title desc" role="img">
  <title>Scrapify logo</title>
  <desc>A simple wordmark and browser-search icon for Scrapify.</desc>
  <g transform="translate(8 8) scale(1.5)">
    ${iconContent}
  </g>
  <text x="122" y="92" fill="${textColor}" font-size="52" font-weight="700" letter-spacing="-1.4" font-family="ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif">Scrapify</text>
</svg>
`;
}

async function writeTextFile(filePath, contents) {
  await writeFile(filePath, contents, "utf8");
}

async function generatePngs(iconSvgPath) {
  const source = await readFile(iconSvgPath);

  for (const size of sizes) {
    const outputPath = path.join(pngDir, `scrapify-${size}.png`);

    await sharp(source, { density: 1024 })
      .resize(size, size)
      .png()
      .toFile(outputPath);
  }
}

async function generateIco() {
  const icoSizes = [16, 32, 64, 128, 256];
  const pngBuffers = await Promise.all(
    icoSizes.map((size) => readFile(path.join(pngDir, `scrapify-${size}.png`))),
  );

  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(pngBuffers.length, 4);

  let offset = header.length + pngBuffers.length * 16;
  const entries = [];

  for (let index = 0; index < pngBuffers.length; index += 1) {
    const size = icoSizes[index];
    const buffer = pngBuffers[index];
    const entry = Buffer.alloc(16);

    entry.writeUInt8(size === 256 ? 0 : size, 0);
    entry.writeUInt8(size === 256 ? 0 : size, 1);
    entry.writeUInt8(0, 2);
    entry.writeUInt8(0, 3);
    entry.writeUInt16LE(1, 4);
    entry.writeUInt16LE(32, 6);
    entry.writeUInt32LE(buffer.length, 8);
    entry.writeUInt32LE(offset, 12);

    entries.push(entry);
    offset += buffer.length;
  }

  const icoBuffer = Buffer.concat([header, ...entries, ...pngBuffers]);
  const faviconPath = path.join(brandDir, "favicon.ico");

  await writeFile(faviconPath, icoBuffer);
  await writeFile(path.join(appDir, "favicon.ico"), icoBuffer);
}

async function main() {
  await mkdir(brandDir, { recursive: true });
  await mkdir(pngDir, { recursive: true });

  const primaryIcon = buildBrowserSearchIconSvg({
    stroke: palette.slate950,
  });
  const lightIcon = buildBrowserSearchIconSvg({
    stroke: palette.slate50,
  });
  const monoIcon = buildBrowserSearchIconSvg({
    stroke: palette.slate900,
  });

  await writeTextFile(path.join(brandDir, "scrapify-icon.svg"), primaryIcon);
  await writeTextFile(path.join(brandDir, "scrapify-icon-mono.svg"), monoIcon);
  await writeTextFile(path.join(appDir, "icon.svg"), primaryIcon);

  await writeTextFile(
    path.join(brandDir, "scrapify-logo.svg"),
    buildLogoSvg({
      textColor: palette.slate950,
      iconSvg: primaryIcon,
    }),
  );

  await writeTextFile(
    path.join(brandDir, "scrapify-logo-dark.svg"),
    buildLogoSvg({
      textColor: palette.slate50,
      iconSvg: lightIcon,
    }),
  );

  await writeTextFile(
    path.join(brandDir, "scrapify-logo-mono.svg"),
    buildLogoSvg({
      textColor: palette.slate900,
      iconSvg: monoIcon,
    }),
  );

  await generatePngs(path.join(brandDir, "scrapify-icon.svg"));
  await generateIco();
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
