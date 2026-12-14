import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  HERO_BUNDLE_MAGIC,
  createFrameBlob,
  getFramePayloadView,
  parseFramesBundle,
} from '../motion/heroFramesBundle';

function buildTestBundle(frames: Uint8Array[], formatCode = 1, width = 1280, height = 720): ArrayBuffer {
  const frameCount = frames.length;
  const headerBytes = 20 + frameCount * 8;
  const payloadBytes = frames.reduce((acc, f) => acc + f.byteLength, 0);
  const buffer = new ArrayBuffer(headerBytes + payloadBytes);
  const view = new DataView(buffer);

  view.setUint32(0, HERO_BUNDLE_MAGIC, true);
  view.setUint32(4, formatCode, true);
  view.setUint32(8, frameCount, true);
  view.setUint32(12, width, true);
  view.setUint32(16, height, true);

  let cursor = 20;
  let offset = headerBytes;
  const outBytes = new Uint8Array(buffer);
  for (const frame of frames) {
    view.setUint32(cursor, offset, true);
    view.setUint32(cursor + 4, frame.byteLength, true);
    outBytes.set(frame, offset);
    cursor += 8;
    offset += frame.byteLength;
  }

  return buffer;
}

describe('heroFramesBundle parser hardening and zero-copy views', () => {
  it('parses a valid bundle and exposes zero-copy Uint8Array views sharing the same ArrayBuffer', () => {
    const f0 = new Uint8Array([82, 73, 70, 70, 1, 2]);
    const f1 = new Uint8Array([82, 73, 70, 70, 9, 8, 7]);
    const raw = buildTestBundle([f0, f1], 1, 1280, 720);

    const parsed = parseFramesBundle(raw);
    expect(parsed.mimeType).toBe('image/webp');
    expect(parsed.frameCount).toBe(2);
    expect(parsed.width).toBe(1280);
    expect(parsed.height).toBe(720);

    const view1 = getFramePayloadView(parsed, 1);
    expect(view1.buffer).toBe(raw);
    expect(Array.from(view1)).toEqual([82, 73, 70, 70, 9, 8, 7]);

    const blob0 = createFrameBlob(parsed, 0);
    expect(blob0.size).toBe(6);
    expect(blob0.type).toBe('image/webp');
  });

  it('rejects truncated headers, invalid magic numbers, and unsupported format codes', () => {
    expect(() => parseFramesBundle(new ArrayBuffer(12))).toThrow(RangeError);

    const badMagic = buildTestBundle([new Uint8Array([1, 2, 3])]);
    new DataView(badMagic).setUint32(0, 0x12345678, true);
    expect(() => parseFramesBundle(badMagic)).toThrow(/magic/i);

    const badFormat = buildTestBundle([new Uint8Array([1, 2, 3])], 99);
    expect(() => parseFramesBundle(badFormat)).toThrow(/format/i);
  });

  it('rejects malicious frame counts, truncated index tables, and out-of-bounds frame slices', () => {
    const emptyFrames = buildTestBundle([]);
    expect(() => parseFramesBundle(emptyFrames)).toThrow(RangeError);

    const corruptedOffset = buildTestBundle([new Uint8Array([10, 20, 30, 40])]);
    new DataView(corruptedOffset).setUint32(20, 999999, true);
    expect(() => parseFramesBundle(corruptedOffset)).toThrow(RangeError);

    const valid = parseFramesBundle(buildTestBundle([new Uint8Array([1, 2])]));
    expect(() => getFramePayloadView(valid, -1)).toThrow(RangeError);
    expect(() => getFramePayloadView(valid, 2)).toThrow(RangeError);
  });

  it('validates the production public/media/hero-frames.bin bundle integrity', () => {
    const rawFile = readFileSync(resolve(process.cwd(), 'public/media/hero-frames.bin'));
    const ab = rawFile.buffer.slice(rawFile.byteOffset, rawFile.byteOffset + rawFile.byteLength);
    const parsed = parseFramesBundle(ab);

    expect(parsed.frameCount).toBeGreaterThanOrEqual(30);
    expect(parsed.width).toBe(1280);
    expect(parsed.height).toBe(720);
    expect(getFramePayloadView(parsed, 0).byteLength).toBeGreaterThan(100);
  });
});
