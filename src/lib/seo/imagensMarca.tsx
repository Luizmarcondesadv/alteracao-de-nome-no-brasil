/* eslint-disable @next/next/no-img-element */
import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { ImageResponse } from "next/og";
import sharp from "sharp";

async function lerImagem(nomeArquivo: string): Promise<string> {
  const imagem = await readFile(
    join(process.cwd(), "public", "images", nomeArquivo),
  );
  const png = await sharp(imagem).png().toBuffer();
  return `data:image/png;base64,${png.toString("base64")}`;
}

export async function criarImagemSocialPadrao(): Promise<ImageResponse> {
  const logo = await lerImagem("logo-mcds.webp");

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#f88123",
      }}
    >
      <img
        src={logo}
        alt=""
        width={680}
        height={549}
        style={{ width: 680, height: 549, objectFit: "contain" }}
      />
    </div>,
    { width: 1200, height: 630 },
  );
}

export async function criarIconeMarca(
  dimensao: number,
): Promise<ImageResponse> {
  const logo = await lerImagem("logo-mcds.webp");

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#f88123",
      }}
    >
      <img
        src={logo}
        alt=""
        width={dimensao}
        height={dimensao}
        style={{ width: "100%", height: "100%", objectFit: "contain" }}
      />
    </div>,
    { width: dimensao, height: dimensao },
  );
}
