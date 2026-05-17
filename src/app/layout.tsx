import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  display: "swap",
});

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
      className={`${plusJakartaSans.variable} font-sans antialiased text-slate-800 bg-slate-50`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
