import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "PlotInNaviMumbai",
    short_name: "PlotInNaviMumbai",
    description:
      "Plot advisory for Navi Mumbai — Ulwe, Kharghar, Panvel, Taloja and Dronagiri.",
    start_url: "/",
    display: "standalone",
    background_color: "#cfdce3",
    theme_color: "#0b1220",
    icons: [{ src: "/icon", sizes: "32x32", type: "image/png" }],
  };
}
