import type { Metadata } from "next";
import PDFactoryClient from "@/components/pdfactory/PDFactoryClient";

export const metadata: Metadata = {
  title: "PDFactory | Risk Free Tech",
  description:
    "PDFactory is a UI-first workspace to convert, reorder, split, merge, cut, and truncate PDFs from mixed file inputs.",
};

export default function PDFactoryPage() {
  return <PDFactoryClient />;
}
