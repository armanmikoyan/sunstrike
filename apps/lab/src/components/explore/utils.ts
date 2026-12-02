/** Split the revealed frames into fixed board pages; the last page may be short. */
export function chunkPages<T>(items: readonly T[], size: number): T[][] {
  if (size <= 0) return [];

  const pages: T[][] = [];

  for (let index = 0; index < items.length; index += size) {
    pages.push(items.slice(index, index + size));
  }

  return pages;
}
