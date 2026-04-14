import type { Metadata } from "next";
import { Space_Grotesk, DM_Sans } from "next/font/google";
import "./globals.css";

const heading = Space_Grotesk({ 
  subsets: ["latin"], 
  variable: "--font-heading",
  weight: ['300', '400', '500', '600', '700'] 
});

const body = DM_Sans({ 
  subsets: ["latin"], 
  variable: "--font-body",
  weight: ['400', '500', '700'] 
});

export const metadata: Metadata = {
  title: "SOJ Digitals | Precision Branding & Vibrant Impressions",
  description: "Specialist in Sport Streetwear, Digital Printing, and Corporate Souvenirs in Abeokuta.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${heading.variable} ${body.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}