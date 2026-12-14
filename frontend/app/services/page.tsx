import type { Metadata } from "next";
import Image from "next/image";
import { RiArrowRightLongFill } from "react-icons/ri";
import { MotionSection, RevealBlock, MotionButton } from "@/components/MotionContainers";
import Mmachi from "@/assets/MmachiBrand.png";

export const metadata: Metadata = {
  title: "Our Services | DueSpace Labs & DueSpace Studios Capabilities",
  description:
    "Discover what DueSpace Labs and DueSpace Studios ship: web applications, product MVPs, UI/UX design, brand identity, motion graphics, and video production in structured sprints.",
  keywords:
    "DueSpace Services, DueSpace Labs, DueSpace Studios, Web Applications, Product MVPs, UI UX Design, Brand Identity, Motion Graphics, Video Production, Software Engineering",
  alternates: {
    canonical: "https://duespace.com/services",
  },
  openGraph: {
    title: "Our Services | DueSpace Labs & DueSpace Studios Capabilities",
    description:
      "Discover what DueSpace Labs and DueSpace Studios ship: web applications, product MVPs, UI/UX design, brand identity, motion graphics, and video production in structured sprints.",
    url: "https://duespace.com/services",
    siteName: "DueSpace",
    images: ["/Logo.jpg"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Our Services | DueSpace Labs & DueSpace Studios Capabilities",
    description:
      "Discover what DueSpace Labs and DueSpace Studios ship: web applications, product MVPs, UI/UX design, brand identity, motion graphics, and video production in structured sprints.",
    images: ["/Logo.jpg"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "DueSpace Capabilities",
  provider: {
    "@type": "Organization",
    name: "DueSpace",
    url: "https://duespace.com",
  },
  serviceType: "Software Development & Design Services",
  description:
    "Uncompromised product development, web applications, branding, and motion design shipped to production.",
};

export default function ServicesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <MotionSection className="mx-auto my-10 w-[90%] max-w-2xl md:max-w-295 md:my-16">
        {/* Section Badge */}
        <div className="mb-4">
          <span className="badge badge-outline rounded-full border border-[#7C3AED] p-5 font-space text-xs text-[#7C3AED]">
            REGISTRY SYSTEM
          </span>
        </div>

        {/* caption */}
        <p className="font-bold text-[32px] md:text-5xl">
          Our Capabilities. Your Deliverables.
        </p>
        <p className="mb-4">
          An uncompromised breakdown of what DueSpace Studios and DueSpace Labs
          actually ship to production.
        </p>

        {/* duespace studios and duespace labs */}
        <div className="mb-10 flex gap-4">
          <span className="w-47 badge badge-outline border border-[#7C3AED] p-5 font-space text-xs bg-linear-to-r from-[#7C3AED] to-[#F97316] bg-clip-text text-transparent">
            DUESPACE LABS
          </span>
          <span className="w-47 badge badge-outline border border-[#7C3AED] p-5 font-space text-xs bg-linear-to-r from-[#7C3AED] to-[#67E8F9] bg-clip-text text-transparent">
            DUESPACE STUDIOS
          </span>
        </div>
        <RevealBlock scale>
          <Image
            src={Mmachi}
            alt="Mmachi Brand"
            className="mb-10 w-full max-h-115 object-cover object-top"
          />
        </RevealBlock>

        {/* How we measure Quality */}
        <RevealBlock>
          <p className="font-bold text-[20px]">How we measure Quality</p>

          <ul className="list-disc p-5 mb-10 md:grid md:grid-cols-3 md:gap-8 md:pl-5">
            <li className="mb-1 font-bold">
              Execution over everything{" "}
              <span className="font-normal">
                : We are not a discussion group. We are a team that ships
              </span>
            </li>
            <li className="mb-1 font-bold">
              Real work, Real growth:{" "}
              <span className="font-normal">
                We focus on delivering tangible results that drive real impact
              </span>
            </li>
            <li className="mb-1 font-bold">
              Africa builds for Africa:{" "}
              <span className="font-normal">
                We are committed to building solutions that are relevant and
                impactful for the African market.
              </span>
            </li>
          </ul>
        </RevealBlock>

        {/* start a project */}
        <a href="https://tally.so/r/ODg90k">
          <MotionButton className="btn mt-4 w-63.75 h-8.25 border-none bg-[#7C3AED] text-[16px] text-white">
            Start a Project
            <RiArrowRightLongFill className="inline-block size-6" />
          </MotionButton>
        </a>
      </MotionSection>
    </>
  );
}

