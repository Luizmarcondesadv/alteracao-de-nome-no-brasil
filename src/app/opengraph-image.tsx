import { criarImagemSocialPadrao } from "@/lib/seo/imagensMarca";

export const alt =
  "MCDS Marcondes Advocacia — alteração de sobrenome no Brasil";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const runtime = "nodejs";

export default function OpenGraphImage() {
  return criarImagemSocialPadrao();
}
