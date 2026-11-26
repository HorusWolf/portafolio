import { renderOg } from "@/lib/og";
import { site } from "@/content/site";

export const alt = site.fullName;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return renderOg({
    kicker: "Portafolio · 2026",
    title: "Francisco Mejía",
    meta: "Ingeniero en Computación · Full-stack · Managua, Nicaragua",
  });
}
