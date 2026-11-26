import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mafia",
  description: "Enjoy!",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
