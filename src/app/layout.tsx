import type { Metadata } from "next";
import { Special_Elite } from "next/font/google";
import "./globals.css";

const specialElite = Special_Elite({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-special-elite",
});

export const metadata: Metadata = {
  title: "Mafia",
  description: "Enjoy!",
};

import { Providers } from "./providers";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={specialElite.variable}>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
