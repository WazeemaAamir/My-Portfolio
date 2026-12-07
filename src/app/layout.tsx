
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://my-portfolio-ssef.vercel.app"),

  title: "Wazeema Aamir | Full-Stack Software Engineer",

  description:
    "Wazeema Aamir is a Full-Stack Software Engineer specializing in React.js, Next.js, TypeScript, Node.js, and modern responsive web applications.",

  applicationName: "Wazeema Aamir Portfolio",

  openGraph: {
    title: "Wazeema Aamir | Full-Stack Software Engineer",
    description:
      "Building modern web applications, scalable platforms, and RESTful APIs with Next.js, TypeScript, and Node.js.",
    url: "https://my-portfolio-ssef.vercel.app",
    siteName: "Wazeema Aamir Portfolio",
    images: [
      {
        url: "/portfolio-preview.png",
        width: 1200,
        height: 630,
        alt: "Wazeema Aamir - Full-Stack Software Engineer Portfolio",
      },
    ],
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Wazeema Aamir | Full-Stack Software Engineer",
    description:
      "Explore my web development projects and technical skills.",
    images: ["/portfolio-preview.png"],
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}
