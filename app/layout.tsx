import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Giftlist",
  description: "A family wishlist where nobody buys the same gift twice.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
