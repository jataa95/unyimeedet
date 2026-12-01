import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Manrope } from "next/font/google";
import { site, allWorks } from "@/content/site";
import { Preloader } from "@/components/Preloader";
import { SmoothScroll } from "@/components/SmoothScroll";
import "lenis/dist/lenis.css";
import "./globals.css";

const serif = Instrument_Serif({ variable: "--font-serif", subsets: ["latin"], weight: "400", style: ["normal", "italic"], display: "swap" });
const sans = Manrope({ variable: "--font-sans", subsets: ["latin"], display: "swap" });

const title = "Unyime Edet | Figurative Painter, Oil & Watercolour";
const description =
  "Unyime Edet is a figurative painter working in oil and watercolour: portraits of gaze, stillness and light. View selected works, studio films and enquire about originals or portrait commissions.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: "%s | Unyime Edet" },
  description,
  keywords: ["Unyime Edet", "figurative painter", "oil painting", "watercolour portrait", "African contemporary art", "portrait commission"],
  authors: [{ name: site.name }],
  openGraph: { title, description, url: site.url, siteName: site.name, type: "website" },
  twitter: { card: "summary_large_image", title, description },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = { themeColor: "#101413" };

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      name: site.name,
      jobTitle: site.role,
      url: site.url,
      email: site.email,
      sameAs: [site.instagram],
    },
    ...allWorks.map((w) => ({
      "@type": "VisualArtwork",
      name: w.title,
      artMedium: w.medium,
      artform: "Painting",
      creator: { "@type": "Person", name: site.name },
      image: new URL(w.image.src, site.url).toString(),
    })),
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(!sessionStorage.getItem("ue-intro")&&!matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.classList.add("preloading")}catch(e){}`,
          }}
        />
      </head>
      <body>
        <Preloader />
        <SmoothScroll />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}
