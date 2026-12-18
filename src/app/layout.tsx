import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "BidLevel: compare sub-contractor bids",
  description:
    "Send one scope to your sub-contractors, compare their rates line by line, award the work and send your client a clean quote.",
};

// One fixed colour scheme (Forest + Sand). Clears any colour a visitor picked with the old selector.
const themeScript = `try{localStorage.removeItem("bidlevel-theme")}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-theme="forest" className={`${inter.variable} h-full antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-full flex-col font-sans">{children}</body>
    </html>
  );
}
