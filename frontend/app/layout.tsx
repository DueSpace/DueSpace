import type { Metadata } from "next";
import "./globals.css";
import { NavBar } from "@/components/NavBar";
import { Footer } from "@/components/Footer";
import { MotionProvider } from "@/components/MotionProvider";

export const metadata: Metadata = {
  metadataBase: new URL("https://duespace.com"),
  title: "DueSpace - Structured Product Teams & Execution Engine",
  description:
    "Connect with high-performing African tech & creative talent. DueSpace builds structured product teams in Labs & Studios to turn startup ideas into reality.",
  keywords:
    "DueSpace, African Tech Talent, Startup Execution Engine, Product Teams, Web Development, UI UX Design",
  authors: [{ name: "DueSpace" }],
  icons: {
    icon: [{ url: "/Logo.jpg", type: "image/jpeg" }],
    shortcut: [{ url: "/Logo.jpg", type: "image/jpeg" }],
    apple: [{ url: "/Logo.jpg", type: "image/jpeg" }],
  },
  openGraph: {
    type: "website",
    title: "DueSpace - Structured Product Teams & Execution Engine",
    description:
      "Connect with high-performing African tech & creative talent. DueSpace builds structured product teams in Labs & Studios to turn startup ideas into reality.",
    images: ["/Logo.jpg"],
    url: "https://duespace.com/",
    siteName: "DueSpace",
  },
  twitter: {
    card: "summary_large_image",
    title: "DueSpace - Structured Product Teams & Execution Engine",
    description:
      "Connect with high-performing African tech & creative talent. DueSpace builds structured product teams in Labs & Studios to turn startup ideas into reality.",
    images: ["/Logo.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <MotionProvider>
          <NavBar />
          {children}
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
