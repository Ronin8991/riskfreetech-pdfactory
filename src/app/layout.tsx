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
  icons: [{ rel: "icon", url: "/favicon.ico" }],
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
