// Minimal, dependency-free JPEG dimension reader.
//
// We used to pull in the `image-size` npm package for this, but as of writing it carries
// unpatched high-severity DoS advisories in its ICNS/JXL/HEIF parsers (GHSA-w3rx-r6r6-pgpr,
// GHSA-5p2g-fcmc-qvqq). We only ever read our own trusted JPEGs from the local filesystem at
// build time, and JPEG dimension parsing is ~30 lines, so a hand-rolled reader avoids the
// dependency (and the advisories) entirely.
//
// Parses the SOF (Start Of Frame) marker's height/width fields per the JPEG spec (ITU-T T.81).

const SOF_MARKERS = new Set([
  0xc0, 0xc1, 0xc2, 0xc3, 0xc5, 0xc6, 0xc7, 0xc9, 0xca, 0xcb, 0xcd, 0xce, 0xcf,
]);

export function readJpegSize(buffer: Buffer): { width: number; height: number } | null {
  if (buffer.length < 4 || buffer[0] !== 0xff || buffer[1] !== 0xd8) return null;

  let offset = 2;
  while (offset + 4 <= buffer.length) {
    if (buffer[offset] !== 0xff) {
      offset += 1;
      continue;
    }
    const marker = buffer[offset + 1];

    // Markers with no payload length to skip.
    if (marker === 0xd8 || marker === 0xd9 || (marker >= 0xd0 && marker <= 0xd7)) {
      offset += 2;
      continue;
    }

    const segmentLength = buffer.readUInt16BE(offset + 2);

    if (SOF_MARKERS.has(marker)) {
      const height = buffer.readUInt16BE(offset + 5);
      const width = buffer.readUInt16BE(offset + 7);
      return { width, height };
    }

    offset += 2 + segmentLength;
  }

  return null;
}
