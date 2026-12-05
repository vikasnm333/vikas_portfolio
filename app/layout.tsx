import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vikas N M | CSE Student & Software Developer",
  description:
    "Portfolio of Vikas N M, a Computer Science and Engineering student interested in software development, cloud computing, AI, IoT and cybersecurity.",
  keywords: [
    "Vikas N M",
    "Portfolio",
    "Software Developer",
    "Computer Science",
    "Java",
    "Python",
    "React",
    "IoT",
    "AWS",
  ],
  authors: [{ name: "Vikas N M" }],
  openGraph: {
    title: "Vikas N M | CSE Student & Software Developer",
    description:
      "Projects, skills and achievements of Vikas N M, a CSE student building practical software, IoT and cloud solutions.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#050816",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
