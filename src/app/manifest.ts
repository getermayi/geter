import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Geter Mayi",
    short_name: "Geter Mayi",
    description: "Brand, content, websites and growth for local businesses.",
    start_url: "/",
    display: "standalone",
    background_color: "#F6F5F1",
    theme_color: "#0A0F1C",
    icons: [
      { src: "/icon", sizes: "64x64", type: "image/png" },
      { src: "/apple-icon", sizes: "180x180", type: "image/png" },
    ],
  };
}
