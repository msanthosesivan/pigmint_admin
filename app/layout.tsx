import type { Metadata } from "next";
import "./admin.css";

export const metadata: Metadata = { title: "pigmint dashboard", robots: { index: false, follow: false } };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500&family=Outfit:wght@600&display=swap" />
      </head>
      <body style={{ margin: 0 }}><div className="adm">{children}</div></body>
    </html>
  );
}
