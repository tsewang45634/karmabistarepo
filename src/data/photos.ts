import type { ImageAsset } from "@/types";

/**
 * PLACEHOLDER PHOTOGRAPHY — free photos under the Unsplash License
 * (https://unsplash.com/license), checked on 2026-12-19. None are Unsplash+.
 * Replace with Karma's own photos when they arrive; keep the credit fields for any stock photo.
 *
 * `src` asks Unsplash for a size-capped original; next/image then serves responsive sizes.
 */

function unsplash(
  photo: string,
  pageId: string,
  photographer: string,
  alt: string,
  ratio: [number, number],
  width = 2400,
): ImageAsset {
  return {
    src: `https://images.unsplash.com/${photo}?auto=format&fit=crop&w=${width}&q=80`,
    alt,
    width,
    height: Math.round((width * ratio[1]) / ratio[0]),
    credit: `${photographer} / Unsplash`,
    creditUrl: `https://unsplash.com/photos/${pageId}`,
  };
}

export const photos = {
  upperMustangRidges: unsplash(
    "photo-1758784444409-ceda4e438d06",
    "VJsF4UsugIg",
    "ashok acharya",
    "Eroded ochre ridges of Upper Mustang beneath a blue sky with distant snow peaks",
    [3, 2],
  ),
  upperMustangValley: unsplash(
    "photo-1758701320941-89f86492c1ef",
    "8amh9DSCkd4",
    "ashok acharya",
    "Arid valley in Upper Mustang with terraced fields and a village",
    [3, 2],
  ),
  upperMustangVillage: unsplash(
    "photo-1758701320640-048f894e6639",
    "-Jd_T2flhQ0",
    "ashok acharya",
    "A village of flat-roofed houses in the dry landscape of Upper Mustang",
    [3, 2],
  ),
  kagbeni: unsplash(
    "photo-1773428050189-b0641c4a0313",
    "NOmsqTRABvw",
    "Chandan Chaurasia",
    "Kagbeni village and its terraced fields in the Kali Gandaki valley, Lower Mustang",
    [4, 3],
  ),
  poonHillDawn: unsplash(
    "photo-1485470733090-0aae1788d5af",
    "v7daTKlZzaw",
    "Daniel Leone",
    "Annapurna peaks under the stars, seen from Poon Hill before sunrise",
    [1000, 633],
  ),
  mustangTrekkers: unsplash(
    "photo-1619463206719-f87a692cdd7a",
    "tM7p9GOBPwk",
    "Chandan Chaurasia",
    "Two trekkers walking through the eroded hills of Mustang",
    [4, 3],
  ),
  mustangStupa: unsplash(
    "photo-1608275565739-c0be72b1da5e",
    "P2Jhx_BW-Ds",
    "Chandan Chaurasia",
    "A red, white and gold Buddhist stupa in Upper Mustang",
    [4, 3],
  ),
  skyCaves: unsplash(
    "photo-1760088380809-824d911ea166",
    "1m3sdCUF3do",
    "ashok acharya",
    "Ancient sky caves carved into a sandstone cliff near Lo Manthang",
    [2, 3],
    1600,
  ),
  loManthangCliffs: unsplash(
    "photo-1642402734863-15ead077a324",
    "Tg1E3435-sM",
    "Chandan Chaurasia",
    "Autumn trees below eroded cliffs in the Lo Manthang area of Mustang",
    [4, 3],
  ),
  mustangGoldenCliff: unsplash(
    "photo-1540876391606-b23004064563",
    "cvPRC0hKzBI",
    "Samrat Khadka",
    "Golden rock cliffs above a dry riverbed in Mustang",
    [3, 2],
  ),
  marpha: unsplash(
    "photo-1540876508220-988a11575ed6",
    "BPaH-9HM0gI",
    "Samrat Khadka",
    "Stone houses of Marpha village in a deep mountain valley",
    [3, 2],
  ),
  yakLane: unsplash(
    "photo-1540876606345-4361bf1f096f",
    "J8CCCYIG8ic",
    "Samrat Khadka",
    "A man leading a black yak through a narrow stone lane",
    [3, 2],
  ),
} satisfies Record<string, ImageAsset>;
