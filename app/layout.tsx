import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const font = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans"
});

export const metadata: Metadata = {
  title: "SAP CPI Mentor",
  description:
    "Interactive mentor for fast-tracking into SAP Cloud Platform Integration with pragmatic, hands-on coaching."
};

type RootLayoutProps = {
  children: React.ReactNode;
};

const RootLayout = ({ children }: RootLayoutProps) => (
  <html lang="en" className={font.variable}>
    <body className="font-sans bg-slate-950 text-slate-100">{children}</body>
  </html>
);

export default RootLayout;
