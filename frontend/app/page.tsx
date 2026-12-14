import type { Metadata } from "next";
import { MotionDiv } from "@/components/MotionContainers";
import { WhyFoundersChoose } from "@/components/WhyFoundersChoose";
import { HowWeWork } from "@/components/HowWeWork";
import { FeatureProjects } from "@/components/FeatureProjects";
import { WhatWeBuild } from "@/components/WhatWeBuild";
import { StructuredProductTeams } from "@/components/StructuredProductTeams";
import { WhyHireInHouse } from "@/components/WhyHireInHouse";
import { WhoWeAre } from "@/components/WhoWeAre";

export const metadata: Metadata = {
  title: "DueSpace - Structured Product Teams & Execution Engine for Startups",
  description:
    "Connect with high-performing African tech & creative talent. DueSpace builds structured product teams in Labs & Studios to turn startup ideas into production-ready digital products.",
  keywords:
    "DueSpace, African Tech Talent, Startup Execution Engine, Product Teams, Web Development, UI UX Design, Software Engineering, MVP Building, DueSpace Labs, DueSpace Studios",
  alternates: {
    canonical: "https://duespace.com/",
  },
  openGraph: {
    title: "DueSpace - Structured Product Teams & Execution Engine for Startups",
    description:
      "Connect with high-performing African tech & creative talent. DueSpace builds structured product teams in Labs & Studios to turn startup ideas into production-ready digital products.",
    url: "https://duespace.com/",
    siteName: "DueSpace",
    images: ["/Logo.jpg"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "DueSpace - Structured Product Teams & Execution Engine for Startups",
    description:
      "Connect with high-performing African tech & creative talent. DueSpace builds structured product teams in Labs & Studios to turn startup ideas into production-ready digital products.",
    images: ["/Logo.jpg"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "DueSpace",
  url: "https://duespace.com",
  logo: "https://duespace.com/Logo.jpg",
  description:
    "Ecosystem connecting African tech and creative talent with founders to build high-impact digital products.",
  sameAs: [],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <MotionDiv className="w-full">
        <StructuredProductTeams />
        <WhatWeBuild />
        <WhyFoundersChoose />
        <HowWeWork />
        <FeatureProjects />
        <WhyHireInHouse />
        <WhoWeAre />
      </MotionDiv>
    </>
  );
}
