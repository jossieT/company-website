import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL('http://localhost:3000'), // Replace with actual production domain later
  title: { default: 'TechCorp - Enterprise Systems', template: '%s | TechCorp' },
  description: 'Scalable business systems and AI solutions for modern enterprises.',
  openGraph: { type: 'website', locale: 'en_ET', url: '/' },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="font-sans antialiased text-slate-800 bg-slate-50"
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
