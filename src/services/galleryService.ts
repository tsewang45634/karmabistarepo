import { gallery } from "@/data/gallery";
import type { GalleryImage } from "@/types";

/**
 * Gallery access. Later: GET /api/gallery (NestJS, images managed in the admin), same return type.
 */
export async function getGallery(): Promise<GalleryImage[]> {
  return gallery;
}
