import { site } from "@/data/site";
import { OG_CONTENT_TYPE, OG_SIZE, renderOgCard } from "@/lib/og";

export const alt = `${site.name} — Software Engineer`;
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function OpenGraphImage() {
  return renderOgCard({
    eyebrow: "Software Engineer",
    title: site.name,
    subtitle: "Building reliable software that makes a real difference in people's everyday lives.",
  });
}
