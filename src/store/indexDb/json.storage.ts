import { compressToUTF16, decompressFromUTF16 } from 'lz-string';
import { get, set, del } from 'idb-keyval';

const COMPRESSION_THRESHOLD = 500_000;

export const optimizedStorage = {
  getItem: async (name: string) => {
    const item = await get(name);
    if (!item) return null;

    return item.compressed
      ? {
          ...item,
          data: JSON.parse(decompressFromUTF16(item.data)),
        }
      : item;
  },
  setItem: async (name: string, value: string) => {
    const shouldCompress = value?.length > COMPRESSION_THRESHOLD;
    const dataToStore = shouldCompress
      ? { compressed: true, data: compressToUTF16(value) }
      : { compressed: false, data: value };

    await set(name, dataToStore);
  },
  removeItem: del,
};
