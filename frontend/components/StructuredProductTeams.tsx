"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Hero from "@/assets/hero.png";
import {
  fadeUpVariants,
  scaleInVariants,
  staggerContainerVariants,
  staggerItemVariants,
  SPRING_SNAPPY,
  VIEWPORT_ONCE,
} from "@/lib/motion";

// Icons
import { LiaToolsSolid } from "react-icons/lia";
import { FiCloud } from "react-icons/fi";
import { GoGear } from "react-icons/go";
import { LuRocket, LuSparkles } from "react-icons/lu";
import { RiArrowRightLongFill } from "react-icons/ri";
import type { IconType } from "react-icons";

const INDUSTRIES: { id: number; title: string; icon: IconType }[] = [
  {
    id: 1,
    title: "MVPs",
    icon: LuRocket,
  },
  {
    id: 2,
    title: "SaaS",
    icon: FiCloud,
  },
  {
    id: 3,
    title: "FinTech",
    icon: GoGear,
  },
  {
    id: 4,
    title: "AIProducts",
    icon: LuSparkles,
  },
  {
    id: 5,
    title: "Tools",
    icon: LiaToolsSolid,
  },
];

const IndustryCard = ({ icon: Icon, title }: { icon: IconType; title: string }) => (
  <motion.div
    variants={staggerItemVariants}
    whileHover={{ y: -4, scale: 1.05 }}
    transition={SPRING_SNAPPY}
    className="flex flex-col items-center justify-center gap-3"
  >
    <Icon className="text-xl text-[#7C3AED] md:text-xl" />
    <p className="text-sm text-gray-900">{title}</p>
  </motion.div>
);

export const StructuredProductTeams = () => {
  return (
    <section className="mx-auto w-[95%] max-w-2xl md:max-w-295">
      {/* Badge */}
      <motion.span
        initial="hidden"
        animate="visible"
        variants={fadeUpVariants}
        className="badge badge-outline mb-4 rounded-full border border-[#7C3AED] p-5 font-space text-xs text-[#7C3AED]"
      >
        STRUCTURED PRODUCT TEAMS
      </motion.span>

      {/* Heading */}
      <div className="md:grid md:grid-cols-[.92fr_1.08fr] md:items-center md:gap-12">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainerVariants}
        >
          <motion.div variants={staggerItemVariants}>
            <span className="mt-4 text-4xl font-bold leading-tight w-70 md:w-full text-black md:text-4xl">
              Your Product Idea Is Ready.
            </span>{" "}
            <span className="font-semibold text-3xl w-70 md:w-full md:text-4xl">
              Your Tech Team Should Be Too.
            </span>
          </motion.div>

          {/* Description */}
          <motion.p
            variants={staggerItemVariants}
            className="mt-6 text-lg leading-7 text-gray-900 lg:w-124"
          >
            DueSpace gives you a structured, vetted team of developers and
            creatives ready to sprint from brief to shipped product. No hiring
            cycles, no overhead. Just execution.
          </motion.p>

          {/* Buttons */}
          <motion.div
            variants={staggerItemVariants}
            className="my-5 md:flex md:gap-3"
          >
            <a href="https://tally.so/r/ODg90k">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                transition={SPRING_SNAPPY}
                className="btn rounded-2xl border border-[#7C3AED] bg-[#7C3AED] px-4 py-6 text-2xl font-medium text-center text-white w-[70%] md:w-auto md:text-lg"
              >
                Start a project
                <RiArrowRightLongFill className="mt-1.75 size-6" />
              </motion.button>
            </a>

            <a href="#how-we-work">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                transition={SPRING_SNAPPY}
                className="btn mt-2 rounded-2xl border border-[#7C3AED] px-4 py-6 text-2xl font-semibold text-black w-[70%] md:mt-0 md:w-auto md:text-lg"
              >
                See How We Work
              </motion.button>
            </a>
          </motion.div>
        </motion.div>

        {/* Hero Image */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={scaleInVariants}
          className="mt-10 overflow-hidden rounded-3xl md:mt-0 md:flex"
        >
          <Image
            src={Hero}
            alt="Structured Product Teams"
            className="h-full w-[90%] mx-auto object-cover md:w-full"
            priority
          />
        </motion.div>
      </div>

      {/* Trusted By */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_ONCE}
        variants={fadeUpVariants}
        className="mt-8 bg-white p-2 pb-2 shadow-sm md:mt-14 md:px-0 md:py-1"
      >
        <h3 className="mb-2 text-center text-sm font-semibold uppercase text-gray-900">
          Trusted By Startups Building
        </h3>

        <motion.div
          variants={staggerContainerVariants}
          className="grid grid-cols-5 gap-4"
        >
          {INDUSTRIES.map((industry) => (
            <IndustryCard
              key={industry.id}
              icon={industry.icon}
              title={industry.title}
            />
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};
