import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Leonida Loot Map — GTA 6 Interactive Map & Loot Tracker",
    short_name: "Leonida Loot Map",
    description:
      "Interactive GTA 6 map and collectible tracker for Hidden Cash, Gang Hideouts, Waink Exotic Cars, and Fences across Vice City and the State of Leonida.",
    start_url: "/",
    display: "standalone",
    background_color: "#09090b",
    theme_color: "#09090b",
    orientation: "any",
    categories: ["games", "entertainment", "utilities"],
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
