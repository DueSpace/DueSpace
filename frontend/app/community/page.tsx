import type { Metadata } from "next";
import { CommunityClient } from "@/components/CommunityClient";

export const metadata: Metadata = {
  title: "Meet Our Builders | DueSpace Community",
  description:
    "Meet the developers, UI/UX designers, product managers, and growth strategists building real-world digital products inside the DueSpace community.",
  keywords:
    "DueSpace Builders, DueSpace Community, Tech Talent Directory, African Developers, UI UX Designers, Product Managers, Growth Analysts, Software Engineers Africa",
  alternates: {
    canonical: "https://duespace.com/community",
  },
  openGraph: {
    title: "Meet Our Builders | DueSpace Community",
    description:
      "Meet the developers, UI/UX designers, product managers, and growth strategists building real-world digital products inside the DueSpace community.",
    url: "https://duespace.com/community",
    siteName: "DueSpace",
    images: ["/Logo.jpg"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Meet Our Builders | DueSpace Community",
    description:
      "Meet the developers, UI/UX designers, product managers, and growth strategists building real-world digital products inside the DueSpace community.",
    images: ["/Logo.jpg"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Meet Our Builders - DueSpace Community",
  description:
    "Directory of tech professionals and creative builders inside the DueSpace network.",
  url: "https://duespace.com/community",
};

export default function CommunityPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <CommunityClient />
    </>
  );
}

