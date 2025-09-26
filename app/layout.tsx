import type { Metadata } from "next";

import { Libre_Franklin as libreFranklin } from "next/font/google";
import "./globals.css";

// ประกาศตัวแปรฟอนต์โดยใช้ชื่อใหม่ที่ชัดเจน
const Libre_Franklin = libreFranklin({
  subsets: ["latin"],
  weight: [ "200", "400", "500",  "700", "800",],
});

export const metadata: Metadata = {
  title: "Myprofile",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th">
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css"
          integrity="sha512-SnH5WK+bZxgPHs44uWIX+LLJAJ9/2PkPKZ5QiAj6Ta86w+fsb2TkcmfRyVX3pBnMFcV7oQPJkl9QevSCWr3W6A=="
          crossOrigin="anonymous"
          referrerPolicy="no-referrer"
        />
      </head>
      <body className={`${Libre_Franklin.className} antialiased`}>
        {children}
      </body>
    </html>
  );
}
