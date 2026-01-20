import type { Metadata } from "next";
import { Space_Grotesk, Fraunces } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
import SessionProvider from "@/components/providers/SessionProvider";
import Navigation from "@/components/Navigation";
import MainWrapper from "@/components/MainWrapper";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Risk Free Tech",
  description: "Risk Free Tech Platform",
  icons: [{ rel: "icon", url: "/favicon.ico" }],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="it">
      <body className={`${spaceGrotesk.variable} ${fraunces.variable} antialiased`}>
        <SessionProvider>
          <Providers>
            <Navigation />
            <MainWrapper>{children}</MainWrapper>
          </Providers>
        </SessionProvider>
      </body>
    </html>
  );
}
