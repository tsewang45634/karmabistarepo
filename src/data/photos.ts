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
  // Added for the gallery; licence checked on each photo page, 2026-12-19.
  loManthangMonastery: unsplash(
    "photo-1760087626526-fedce41538b0",
    "l5vNVF6_VRc",
    "ashok acharya",
    "A Buddhist monastery among rocky cliffs near Lo Manthang, Upper Mustang",
    [3, 2],
  ),
  mustangPrayerFlags: unsplash(
    "photo-1760087627647-2cb2e0b3e1b9",
    "8WQrXX6no1Y",
    "ashok acharya",
    "Colourful prayer flags strung across a dry Mustang hillside",
    [3, 2],
  ),
  prayerFlagCairn: unsplash(
    "photo-1767676357790-2f74c4392da6",
    "1ZFl3f9oruU",
    "Chandan Chaurasia",
    "Prayer flags on a stone cairn with snowy peaks behind, Upper Mustang",
    [4, 3],
  ),
  tijiFestival: unsplash(
    "photo-1768161156295-35061785b09f",
    "vfE7oYMrHMA",
    "Chandan Chaurasia",
    "A man in a red hat and traditional dress at a Buddhist festival in Mustang",
    [3, 2],
  ),
  horseTrail: unsplash(
    "photo-1768160686725-041f271eab72",
    "VqNnQW8-kjA",
    "Chandan Chaurasia",
    "Riders on horseback on a dusty mountain trail in Mustang",
    [4, 3],
  ),
  kaliGandakiBridge: unsplash(
    "photo-1642402734506-d764bed0a902",
    "gHVUc90l3IE",
    "Chandan Chaurasia",
    "Cattle crossing a suspension bridge over the Kali Gandaki river in Mustang",
    [4, 3],
  ),
  poonHillSteps: unsplash(
    "photo-1755015347961-3aaf1d22ca60",
    "q8raQMN7MuQ",
    "Sushanta Rokka",
    "Stone steps climbing through green forest on the Poon Hill trail",
    [3, 2],
  ),
  poonHillForestBridge: unsplash(
    "photo-1755015347580-74fb29f85cb4",
    "a2dYXklr4ng",
    "Sushanta Rokka",
    "A wooden footbridge on a forest path on the Poon Hill trek",
    [2, 3],
    1600,
  ),
  ghorepaniSignpost: unsplash(
    "photo-1770034314456-f24d057bf1a5",
    "XfgfmZ0RTXo",
    "Mat Benjamin",
    "Trail signpost at Ghorepani showing hiking directions",
    [3, 2],
  ),
} satisfies Record<string, ImageAsset>;
