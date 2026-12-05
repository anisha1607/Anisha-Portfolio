import type { Metadata, Viewport } from "next";
import { Fira_Code, Gloock, Plus_Jakarta_Sans } from "next/font/google";
import { Blobs } from "@/components/Blobs";
import { Buddy } from "@/components/Buddy";
import { ClickPop } from "@/components/ClickPop";
import { Footer } from "@/components/Footer";
import { HireEgg } from "@/components/HireEgg";
import { Nav } from "@/components/Nav";
import { site } from "@/content/site";
import "./globals.css";

const sans = Plus_Jakarta_Sans({ subsets: ["latin"], display: "swap", variable: "--font-sans" });
const display = Gloock({ subsets: ["latin"], weight: "400", display: "swap", variable: "--font-display" });
const mono = Fira_Code({ subsets: ["latin"], display: "swap", variable: "--font-mono" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} · ${site.role}`, template: `%s · ${site.name}` },
  description: site.description,
  authors: [{ name: site.name }],
  openGraph: {
    type: "website",
    title: `${site.name} · ${site.role}`,
    description: site.description,
    siteName: site.name,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#FBF7FF",
};

const themeScript = `(function(){document.documentElement.classList.add('js');try{if(localStorage.getItem('theme')==='dark'){document.documentElement.dataset.theme='dark';}}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-bg"
        >
          Skip to content
        </a>
        <Blobs />
        <Nav />
        <main id="main">{children}</main>
        <Footer />
        <HireEgg />
        <Buddy />
        <ClickPop />
      </body>
    </html>
  );
}
