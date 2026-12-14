"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { IconType } from "react-icons";
import { FaLaptopCode } from "react-icons/fa";
import { IoDiamondOutline } from "react-icons/io5";
import { HiArrowLongRight } from "react-icons/hi2";
import { MdSmartDisplay } from "react-icons/md";
import { PiPenNibLight } from "react-icons/pi";
import {
  fadeUpVariants,
  staggerContainerVariants,
  staggerItemVariants,
  SPRING_SNAPPY,
  VIEWPORT_ONCE,
} from "@/lib/motion";

interface ServiceItem {
  id: number;
  title: string;
  description: string;
  icon: IconType;
}

const SERVICES_DATA: ServiceItem[] = [
  {
    id: 1,
    title: "Web Development",
    description:
      "Build scalable web applications, platforms and MVPs engineered for growth.",
    icon: FaLaptopCode,
  },
  {
    id: 2,
    title: "UI/UX Design",
    description:
      "Beautiful, user-centered designs that drive adoption and engagement.",
    icon: PiPenNibLight,
  },
  {
    id: 3,
    title: "Brand & Graphics",
    description:
      "Strong brands that communicate your value and stand out in the market.",
    icon: IoDiamondOutline,
  },
  {
    id: 4,
    title: "Motion Graphics",
    description:
      "Engaging motion that tells your story and elevates your product.",
    icon: MdSmartDisplay,
  },
];

const ServiceCard = ({ service }: { service: ServiceItem }) => {
  const Icon = service.icon;

  return (
    <motion.article
      variants={staggerItemVariants}
      whileHover={{ y: -5 }}
      whileTap={{ scale: 0.99 }}
      transition={SPRING_SNAPPY}
      className="flex flex-col justify-between rounded-2xl bg-white p-4 shadow-sm transition-shadow duration-300 hover:shadow-lg"
    >
      <div>
        <Icon className="mb-1 text-3xl text-[#7C3AED]" />

        <h3 className="pr-17 text-lg font-semibold text-black">
          {service.title}
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-gray-600">
          {service.description}
        </p>
      </div>

      <Link href="/services">
        <button className="mt-4 flex items-center gap-0.5 text-sm font-semibold text-[#7C3AED] transition-all hover:gap-2">
          Learn more
          <HiArrowLongRight className="mt-1 text-xl" />
        </button>
      </Link>
    </motion.article>
  );
};

export const WhatWeBuild = () => {
  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      variants={fadeUpVariants}
      className="mx-auto my-16 w-[95%] max-w-2xl md:max-w-295"
    >
      <span className="badge badge-outline mb-4 rounded-full border border-[#7C3AED] p-5 font-space text-xs text-[#7C3AED]">
        WHAT WE BUILD
      </span>

      <h2 className="mb-4 text-[20px] font-semibold text-gray-900">
        Services That Bring Your Product To Life
      </h2>

      <p className="mt-2 text-sm text-gray-900">
        Everything you need to launch and scale your digital product.
      </p>

      <motion.div
        variants={staggerContainerVariants}
        className="mt-5 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-5"
      >
        {SERVICES_DATA.map((service) => (
          <ServiceCard key={service.id} service={service} />
        ))}
      </motion.div>
    </motion.section>
  );
};
