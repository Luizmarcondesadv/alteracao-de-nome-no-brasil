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
  const [logo, foto] = await Promise.all([
    lerImagem("logo-mcds.webp"),
    lerImagem("fotohero.webp"),
  ]);

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        background: "#3c2820",
        color: "#fff",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          width: "58%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "54px 58px 48px",
        }}
      >
        <img
          src={logo}
          alt=""
          width={170}
          height={137}
          style={{ width: 170, height: 137, objectFit: "cover" }}
        />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span
            style={{
              color: "#f88123",
              fontSize: 23,
              fontWeight: 700,
              letterSpacing: "0.08em",
              marginBottom: 18,
            }}
          >
            BRASILEIROS NO EXTERIOR
          </span>
          <span
            style={{
              fontSize: 55,
              fontWeight: 800,
              letterSpacing: "-0.035em",
              lineHeight: 1.06,
            }}
          >
            Alteração de sobrenome no Brasil
          </span>
          <span
            style={{
              color: "#f6e9dd",
              fontSize: 23,
              lineHeight: 1.35,
              marginTop: 20,
            }}
          >
            Informação jurídica e atendimento à distância
          </span>
        </div>
      </div>
      <div
        style={{
          position: "relative",
          width: "42%",
          height: "100%",
          display: "flex",
          overflow: "hidden",
          borderLeft: "12px solid #f88123",
        }}
      >
        <img
          src={foto}
          alt=""
          width={504}
          height={630}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "50% 28%",
          }}
        />
      </div>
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
