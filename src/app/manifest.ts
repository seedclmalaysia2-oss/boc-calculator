import type { MetadataRoute } from "next";

// Required so the manifest route is prerendered under `output: "export"`.
export const dynamic = "force-static";

/**
 * Web app manifest — makes the calculator installable as a PWA on Android
 * (Chrome offers "Install app" → produces a real launcher icon and opens
 * the app in a standalone window with no browser chrome) and on iOS
 * (Add to Home Screen).
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Starting Point Calculator",
    short_name: "Starting Point",
    description:
      "Educational starting-point calculator for Breath-O Correct Ortho-K lenses — keratometry, eccentricity and refraction in, starting-point lenses out.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#0f172a",
    theme_color: "#2a5193",
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon-maskable-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "/icon-maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
