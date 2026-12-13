"use client";

import Image, { type StaticImageData } from "next/image";
import { motion } from "framer-motion";
import type { IconType } from "react-icons";
import { TbMessageForward } from "react-icons/tb";
import { LuCalendar, LuClock4 } from "react-icons/lu";
import { AiOutlineTeam } from "react-icons/ai";
import {
  fadeUpVariants,
  SPRING_SNAPPY,
  VIEWPORT_ONCE,
} from "@/lib/motion";

// Asset Imports
import Mmachi from "@/assets/MmachiBrand.png";
import Beacon from "@/assets/BeaconAcademy1.png";

interface ProjectDetail {
  icon: IconType;
  label: string;
  value: string;
}

interface ProjectData {
  id: string;
  title: string;
  badgeText: string;
  imageSrc: StaticImageData;
  imageAlt: string;
  details: ProjectDetail[];
}

const PROJECTS_DATA: ProjectData[] = [
  {
    id: "mmachi-financials",
    title: "Mmachi Financials Brand Identity",
    badgeText: "Brand Delivered",
    imageSrc: Mmachi,
    imageAlt: "Mmachi Financials",
    details: [
      {
        icon: LuClock4,
        label: "Timeline",
        value: "10 Days",
      },
      {
        icon: AiOutlineTeam,
        label: "Team",
        value: "1 Brand Designer, 1 Graphic Designer, 1 PM",
      },
      {
        icon: LuCalendar,
        label: "What We Did",
        value: "Brand Strategy, Visual Identity, Logo Design",
      },
      {
        icon: TbMessageForward,
        label: "Outcome",
        value:
          "Delivered A Complete Visual Identity System That Positioned The Startup For Launch Across Digital And Print Platforms.",
      },
    ],
  },
  {
    id: "beacon-academy",
    title: "The Beacon Academy's Website",
    badgeText: "Work Delivered",
    imageSrc: Beacon,
    imageAlt: "Beacon Academy",
    details: [
      {
        icon: LuClock4,
        label: "Timeline",
        value: "2 Weeks",
      },
      {
        icon: AiOutlineTeam,
        label: "Team",
        value: "2 Developers, 1 Project Manager",
      },
      {
        icon: LuCalendar,
        label: "What We Did",
        value:
          "Designed A Responsive, User-Friendly Website With Intuitive Navigation And A Premium Visual Identity",
      },
      {
        icon: TbMessageForward,
        label: "Outcome",
        value:
          "Delivered A Professional Platform That Enhances Brand Presence, Improves User Experience, And Drives Student Engagement.",
      },
    ],
  },
];

const DetailRow = ({
  icon: Icon,
  label,
  value,
}: {
  icon: IconType;
  label: string;
  value: string;
}) => (
  <div className="flex items-start">
    <div className="flex w-36 shrink-0 items-center gap-1.5 text-[0.9rem] text-black/60">
      <Icon aria-hidden="true" className="h-7 w-7 opacity-70" />
      <span>{label}</span>
    </div>

    <div className="ml-6 mt-1 leading-snug text-black/60">{value}</div>
  </div>
);

const ProjectCard = ({ project }: { project: ProjectData }) => (
  <motion.article
    initial="hidden"
    whileInView="visible"
    viewport={VIEWPORT_ONCE}
    variants={fadeUpVariants}
    whileHover={{ y: -3 }}
    transition={SPRING_SNAPPY}
    className="mt-8 md:grid md:grid-cols-[.96fr_1.04fr] md:items-stretch"
  >
    <div className="overflow-hidden rounded-t-2xl md:rounded-l-2xl md:rounded-tr-none">
      <motion.div
        whileHover={{ scale: 1.03 }}
        transition={SPRING_SNAPPY}
        className="h-full w-full"
      >
        <Image
          src={project.imageSrc}
          alt={project.imageAlt}
          className="h-full w-full object-cover md:min-h-full"
        />
      </motion.div>
    </div>

    <div className="rounded-b-2xl bg-white p-4 shadow-sm md:rounded-r-2xl md:rounded-bl-none md:p-7">
      <div className="mb-6 flex items-center justify-between gap-4">
        <h3 className="text-sm font-semibold text-black">{project.title}</h3>

        <span className="badge badge-outline shrink-0 rounded-full border border-[#FFC100] px-3 py-3 text-sm text-[#FFC100]">
          {project.badgeText}
        </span>
      </div>

      <div className="space-y-5 text-sm">
        {project.details.map((detail, index) => (
          <DetailRow
            key={`${project.id}-detail-${index}`}
            icon={detail.icon}
            label={detail.label}
            value={detail.value}
          />
        ))}
      </div>
    </div>
  </motion.article>
);

export const FeatureProjects = () => {
  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      variants={fadeUpVariants}
      className="mx-auto my-10 w-[95%] max-w-2xl font-sans md:max-w-295"
    >
      <div className="mb-4">
        <span className="badge badge-outline rounded-full border border-[#7C3AED] p-5 font-space text-xs text-[#7C3AED]">
          FEATURED PROJECT
        </span>
      </div>

      <h1 className="mb-6 text-xl font-semibold text-gray-900">
        Real Brands. Real Impact
      </h1>

      <div className="space-y-8">
        {PROJECTS_DATA.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </motion.section>
  );
};
