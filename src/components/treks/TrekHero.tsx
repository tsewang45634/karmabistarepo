import Link from "next/link";
import type { Trek } from "@/types";
import { PhotoHeader } from "@/components/ui/PhotoHeader";
import { ChevronRightIcon } from "@/components/ui/icons";
import { formatRegion } from "@/utils/format";

type Props = Pick<Trek, "name" | "region" | "destination" | "summary" | "image">;

/** Photo header for a trek page: breadcrumb, name, destination and summary over the image. */
export function TrekHero({ name, region, destination, summary, image }: Props) {
  return (
    <PhotoHeader
      image={image}
      title={name}
      subtitle={destination}
      lead={summary}
      above={
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li>
              <Link href="/treks" className="hover:text-white hover:underline">
                Treks
              </Link>
            </li>
            <li aria-hidden>
              <ChevronRightIcon className="size-3.5" />
            </li>
            <li>
              <Link href={`/treks#${region}`} className="hover:text-white hover:underline">
                {formatRegion(region)}
              </Link>
            </li>
          </ol>
        </nav>
      }
    />
  );
}
