import "./globals.css";
import type { Metadata } from "next";
import { site, title, description } from "./site";
const image = {
  url: "/hue-share.jpg",
  width: 1200,
  height: 630,
  alt: "Ngọ Môn, Đại Nội Huế",
};
export const metadata: Metadata = {
  metadataBase: site ?? new URL("http://localhost:3412"),
  title,
  description,
  applicationName: "Nét đẹp Cố đô Huế",
  alternates: site ? { canonical: site } : undefined,
  robots: { index: !!site, follow: true },
  openGraph: {
    type: "website",
    locale: "vi_VN",
    siteName: "Nét đẹp Cố đô Huế",
    url: site,
    title,
    description,
    images: [image],
  },
  twitter: { card: "summary_large_image", title, description, images: [image] },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  const tour = {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: title,
    description,
    url: site?.href,
    touristType: "Sinh viên",
    itinerary: {
      "@type": "ItemList",
      itemListElement: [
        "Hà Nội",
        "Đại Nội Huế",
        "Sông Hương",
        "Lăng Tự Đức",
        "Làng hương Thủy Xuân",
        "Lăng Khải Định",
        "Chùa Thiên Mụ",
        "Chợ Đông Ba",
        "Cồn Hến",
        "Hà Nội",
      ].map((name, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: { "@type": "Place", name },
      })),
    },
  };
  return (
    <html lang="vi">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(tour).replace(/</g, "\\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  );
}
