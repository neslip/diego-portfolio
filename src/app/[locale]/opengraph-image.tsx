import { ImageResponse } from "next/og";
import { getDictionary, hasLocale, locales } from "@/content";
import { profile } from "@/content/profile";

export const alt = `${profile.name} · Senior Software Engineer`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function Image({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const dict = getDictionary(hasLocale(locale) ? locale : "es");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#09090b",
          color: "#e4e4e7",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, color: "#22d3ee" }}>github.com/neslip</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, fontWeight: 700, color: "#fafafa" }}>{profile.name}</div>
          <div style={{ display: "flex", fontSize: 40, marginTop: 16 }}>
            {`${dict.hero.role} · ${dict.hero.tagline}`}
          </div>
        </div>
        <div style={{ display: "flex", gap: 16, fontSize: 28, color: "#a1a1aa" }}>
          Go · PHP · AWS · DynamoDB · PostgreSQL
        </div>
      </div>
    ),
    size,
  );
}
