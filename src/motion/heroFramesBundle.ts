export const HERO_BUNDLE_MAGIC = 0x43545746;
const HEADER_FIXED_BYTES = 20;
const MAX_BUNDLE_FRAMES = 2000;
const MAX_FRAME_DIMENSION = 4096;

export interface FramesBundle {
  buffer: ArrayBuffer;
  mimeType: string;
  frameCount: number;
  width: number;
  height: number;
  offsets: Uint32Array;
  lengths: Uint32Array;
}

export function parseFramesBundle(buffer: ArrayBuffer): FramesBundle {
  if (buffer.byteLength < HEADER_FIXED_BYTES) {
    throw new RangeError('Hero frames bundle header truncated');
  }

  const view = new DataView(buffer);
  const magic = view.getUint32(0, true);
  if (magic !== HERO_BUNDLE_MAGIC) {
    throw new Error('Unexpected hero frames bundle magic');
  }

  const formatCode = view.getUint32(4, true);
  if (formatCode !== 1 && formatCode !== 2) {
    throw new Error('Unsupported hero frames bundle format');
  }

  const frameCount = view.getUint32(8, true);
  if (frameCount === 0 || frameCount > MAX_BUNDLE_FRAMES) {
    throw new RangeError('Invalid hero frames bundle frameCount');
  }

  const width = view.getUint32(12, true);
  const height = view.getUint32(16, true);
  if (width === 0 || width > MAX_FRAME_DIMENSION || height === 0 || height > MAX_FRAME_DIMENSION) {
    throw new RangeError('Invalid hero frames bundle dimensions');
  }

  const headerBytes = HEADER_FIXED_BYTES + frameCount * 8;
  if (buffer.byteLength < headerBytes) {
    throw new RangeError('Hero frames bundle index table truncated');
  }

  const mimeType = formatCode === 2 ? 'image/jpeg' : 'image/webp';
  const offsets = new Uint32Array(frameCount);
  const lengths = new Uint32Array(frameCount);

  let cursor = HEADER_FIXED_BYTES;
  for (let i = 0; i < frameCount; i += 1) {
    const offset = view.getUint32(cursor, true);
    const length = view.getUint32(cursor + 4, true);
    if (length === 0 || offset < headerBytes || offset + length > buffer.byteLength) {
      throw new RangeError(`Frame ${i} out of bounds in hero frames bundle`);
    }
    offsets[i] = offset;
    lengths[i] = length;
    cursor += 8;
  }

  return { buffer, mimeType, frameCount, width, height, offsets, lengths };
}

export function getFramePayloadView(bundle: FramesBundle, frameIndex: number) {
  if (!Number.isInteger(frameIndex) || frameIndex < 0 || frameIndex >= bundle.frameCount) {
    throw new RangeError(`Frame index ${frameIndex} out of range`);
  }
  return new Uint8Array(bundle.buffer, bundle.offsets[frameIndex], bundle.lengths[frameIndex]);
}

export function createFrameBlob(bundle: FramesBundle, frameIndex: number): Blob {
  const view = getFramePayloadView(bundle, frameIndex);
  return new Blob([view], { type: bundle.mimeType });
}
