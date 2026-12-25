import { ROUTES, site } from "@/data/site";
import { OG_CONTENT_TYPE, OG_SIZE, renderOgCard } from "@/lib/og";

export const alt = `Experiences — ${site.name}`;
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function OpenGraphImage() {
  return renderOgCard({
    eyebrow: "Career & Journey",
    title: "Experiences",
    subtitle: "Software engineering at Bank Rakyat Indonesia (BRI), Bangkit, and more.",
    pathLabel: ROUTES.experiences,
  });
}
