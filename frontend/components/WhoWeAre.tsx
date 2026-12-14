"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { RiArrowRightLongFill } from "react-icons/ri";
import {
  fadeUpVariants,
  scaleInVariants,
  SPRING_SNAPPY,
  VIEWPORT_ONCE,
} from "@/lib/motion";

export const WhoWeAre = () => {
  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      variants={fadeUpVariants}
      className="mx-auto my-10 w-[95%] max-w-2xl font-sans md:max-w-295"
    >
      {/* Section Badge */}
      <div className="mb-4">
        <span className="badge badge-outline rounded-full border border-[#7C3AED] p-5 font-space text-xs text-[#7C3AED]">
          WHO WE ARE
        </span>
      </div>

      {/* Section Heading */}
      <h2 className="text-xl font-bold text-gray-900 md:text-3xl">
        Your Partner In Building What&apos;s Next
      </h2>

      {/* Section Description */}
      <div className="my-2">
        <p className="mb-3 w-[79%] md:w-[65%]">
          DueSpace connects startups with multidisciplinary product teams while
          helping emerging African professionals gain real-world experience
          through client delivery.
        </p>

        {/* Link to About/Story page */}
        <motion.div
          whileHover={{ x: 4 }}
          transition={SPRING_SNAPPY}
          className="inline-block"
        >
          <Link
            href="/our-story"
            aria-label="Learn more about DueSpace"
            className="font-semibold text-[#7C3AED]"
          >
            Our Story
            <RiArrowRightLongFill className="mb-0.5 ml-1 inline-block size-4.5" />
          </Link>
        </motion.div>
      </div>

      {/* Call-to-Action Card */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_ONCE}
        variants={scaleInVariants}
        className="card my-20 bg-[#7C3AED] px-1.75 py-5 text-white md:my-16 md:flex md:items-center md:justify-between md:px-10 md:py-8"
      >
        {/* Content wrapper (keeps alignment slightly left of center) */}
        <div className="mx-auto w-[60%] -translate-x-4 md:mx-0 md:w-[62%] md:translate-x-0">
          {/* CTA Heading */}
          <h3 className="text-3xl md:text-4xl">Ready to Build Your Product?</h3>

          {/* CTA Description */}
          <p className="mt-2.5">
            Tell us what you&apos;re building. We&apos;ll assemble the right team
            to move from idea to launch.
          </p>

          {/* CTA Button */}
          <a href="https://tally.so/r/ODg90k" className="md:w-[24%]">
            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              transition={SPRING_SNAPPY}
              className="btn mt-4 w-[90%] rounded-xl border-none bg-white text-[16px] text-black md:mt-0 md:w-full"
            >
              Start a Project
              <RiArrowRightLongFill className="inline-block size-6" />
            </motion.button>
          </a>
        </div>
      </motion.div>
    </motion.section>
  );
};
