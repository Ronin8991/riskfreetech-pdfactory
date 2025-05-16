import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
import SessionProvider from "@/components/providers/SessionProvider";
import Navigation from "@/components/Navigation";
import MainWrapper from "@/components/MainWrapper";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Risk Free Tech",
  description: "Risk Free Tech Platform",
  icons: [
    { rel: 'icon', url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
    { rel: 'icon', url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    { rel: 'icon', url: '/favicon-48x48.png', sizes: '48x48', type: 'image/png' },
    { rel: 'apple-touch-icon', url: '/favicon-192x192.png', sizes: '192x192', type: 'image/png' },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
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
