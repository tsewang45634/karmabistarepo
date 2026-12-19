import { SiteShell } from "@/layouts/SiteShell";

// Homepage only: the header sits over the hero photo.
export default function HomeLayout({ children }: LayoutProps<"/">) {
  return <SiteShell headerVariant="overlay">{children}</SiteShell>;
}
