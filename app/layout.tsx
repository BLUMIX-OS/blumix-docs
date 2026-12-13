import type { Metadata } from "next";
import "./globals.css";
import { Inter, Press_Start_2P } from "next/font/google";
import { cn } from "@/lib/utils";
import { Navbar } from "@/components/navbar";

const inter = Inter({subsets:['latin'],variable:'--font-sans'});
const pressStart = Press_Start_2P({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-pixel",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://docs.blumix.dpdns.org"),
  title:{
    default: "BlumixOS — MINIX-based Operating System for SNES",
    template: "%s | BlumixOS",
  },
  keywords: [
    "BlumixOS",
    "BLUMIX",
    "BLUMIX-OS",
    "SNES",
    "Super Nintendo",
    "MINIX",
    "ESP32",
    "Operating System",
    "Kernel",
    "Dumb Terminal",
    "Retrocomputing",
    "Low-level programming",
    "Open Source",
    "LuisOtavio13",
    "BrunoRNS",
  ],
  description:
    "BLUMIX is a MINIX-based operating system designed to turn the SNES into a dumb terminal, using an ESP32 as a communication bridge to the server.",
  authors: [
    { name: "LuisOtavio13", url: "https://github.com/LuisOtavio13" },
    { name: "BrunoRNS", url: "https://github.com/BrunoRNS" },
  ],
  creator: "BLUMIX-OS",
  publisher: "BLUMIX-OS",
  category: "Technology",
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "https://avatars.githubusercontent.com/u/367861675?s=200&v=4",
    apple: "https://avatars.githubusercontent.com/u/367861675?s=200&v=4",
  },
  openGraph: {
    title: "BlumixOS",
    description:
      "BLUMIX is a MINIX-based operating system designed to turn the SNES into a dumb terminal, using an ESP32 as a communication bridge to the server.",
    url: "https://docs.blumix.dpdns.org",
    siteName: "blumix-os",
    images: [
      {
        url: "https://avatars.githubusercontent.com/u/367861675?s=200&v=4",
        width: 800,
        height: 800,
        alt: "BlumixOS logo - Red mascot sitting on an SNES console",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "BlumixOS",
    description:
      "BLUMIX is a MINIX-based operating system designed to turn the SNES into a dumb terminal, using an ESP32 as a communication bridge to the server.",
    images: ["https://avatars.githubusercontent.com/u/367861675?s=200&v=4"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "BlumixOS",
    alternateName: ["BLUMIX", "BLUMIX-OS"],
    applicationCategory: "OperatingSystem",
    operatingSystem: "Super Nintendo Entertainment System (SNES), MINIX",
    description:
      "BLUMIX is a MINIX-based operating system designed to turn the SNES into a dumb terminal, using an ESP32 as a communication bridge to the server.",
    url: "https://docs.blumix.dpdns.org",
    image: "https://avatars.githubusercontent.com/u/367861675?s=800&v=4",
    codeRepository: "https://github.com/BLUMIX-OS/blumix",
    author: [
      {
        "@type": "Person",
        name: "Luis Otavio",
        alternateName: "LuisOtavio13",
        url: "https://github.com/LuisOtavio13",
      },
      {
        "@type": "Person",
        name: "Bruno RNS",
        alternateName: "BrunoRNS",
        url: "https://github.com/BrunoRNS",
      },
    ],
  };

  return (
    <html
      lang="en"
      className={cn("font-sans", inter.variable, pressStart.variable)}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <Navbar />
        <div className="mx-auto w-full max-w-7xl px-3 sm:px-6">
          {children}
        </div>
      </body>
    </html>
  );
}
