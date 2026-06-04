import React from "react";
import type { Metadata, Viewport } from "next";
import Script from "next/script";
// @ts-ignore: side-effect import of CSS file without type declarations
import "../styles/index.css";
// @ts-ignore: side-effect import of CSS file without type declarations
import "../styles/tailwind.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "BA BA REEBA | Premium Lounge Experience",
  description:
    "BA BA REEBA - Premium Lounge Experience. This is food that moves you to taste, to tap, to tune in.",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Inter:wght@300;400;500;600&family=Playfair+Display:wght@400;500;600;700;800;900&family=Antic+Didone&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        {children}

        <Script
          src="https://static.rocket.new/rocket-web.js?_cfg=https%3A%2F%2Fbabareeba3439back.builtwithrocket.new&_be=https%3A%2F%2Fappanalytics.rocket.new&_v=0.1.19"
          strategy="afterInteractive"
        />

        <Script
          src="https://static.rocket.new/rocket-shot.js?v=0.0.2"
          strategy="lazyOnload"
        />
      </body>
    </html>
  );
}