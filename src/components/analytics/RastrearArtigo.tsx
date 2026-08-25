"use client";

import { useEffect } from "react";

interface RastrearArtigoProps {
  slug: string;
}

export function RastrearArtigo({ slug }: RastrearArtigoProps) {
  useEffect(() => {
    window.gtag?.("event", "article_view", { article_slug: slug });
  }, [slug]);

  return null;
}
