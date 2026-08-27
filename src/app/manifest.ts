import type { MetadataRoute } from "next";

import { SITE_ALTERNATE_NAME, SITE_NAME } from "@/lib/constants/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE_ALTERNATE_NAME} | ${SITE_NAME}`,
    short_name: "MCDS Advocacia",
    description:
      "Regularização de alteração de sobrenome no Brasil para brasileiros residentes no exterior.",
    start_url: "/",
    display: "standalone",
    background_color: "#f5efe6",
    theme_color: "#f88123",
    lang: "pt-BR",
    icons: [
      {
        src: "/icon",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
