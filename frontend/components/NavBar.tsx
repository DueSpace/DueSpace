"use client";

import { useState, useEffect, useSyncExternalStore } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import Due from "@/assets/DueSpace.png";
import { FaBars, FaXmark } from "react-icons/fa6";
import { EASE_OUT_EXPO, SPRING_SNAPPY } from "@/lib/motion";

const emptySubscribe = () => () => {};

export const NavBar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const year = useSyncExternalStore(
    emptySubscribe,
    () => new Date().getFullYear(),
    () => 2026
  );

  // Prevent scrolling when full-screen navbar is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const navLinks = [
    
    { name: "Services", path: "/services", external: false },
    { name: "Get in Touch", path: "/get-in-touch", external: false },
    { name: "Community", path: "/community", external: false },
    { name: "Our Story", path: "/our-story", external: false },
    { name: "Join Our Network", path: "https://join.duespace.com", external: true },
  ];

  return (
    <>
      {/* Original Main Navigation Header */}
      <motion.header
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
        className="mx-auto mb-10 flex w-[95%] max-w-2xl items-center justify-between py-3 pr-3 font-sans relative z-40 md:mb-6 md:h-auto md:max-w-full md:w-full md:px-10 md:py-3"
      >
        {/* Company logo */}
        <motion.div
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          transition={SPRING_SNAPPY}
        >
          <Link href="/">
            <Image src={Due} alt="DueSpace Logo" className="w-25 h-auto" priority />
          </Link>
        </motion.div>

        {/* Mobile navigation menu button */}
        <nav className="md:hidden">
          <motion.button
            type="button"
            onClick={() => setIsOpen(true)}
            aria-label="Open navigation menu"
            className="cursor-pointer"
            whileTap={{ scale: 0.9 }}
            transition={SPRING_SNAPPY}
          >
            <FaBars className="text-xl" />
          </motion.button>
        </nav>

        <nav
          className="hidden items-center gap-7 md:flex"
          aria-label="Main navigation"
        >
          {navLinks.map((link) => (
            <motion.div
              key={link.name}
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.97 }}
              transition={SPRING_SNAPPY}
            >
              {link.external ? (
                <a
                  href={link.path}
                  className="text-sm font-semibold transition-colors hover:text-[#7C3AED] text-slate-800"
                >
                  {link.name}
                </a>
              ) : (
                <Link
                  href={link.path}
                  className={`text-sm font-semibold transition-colors hover:text-[#7C3AED] ${
                    pathname === link.path ? "text-[#7C3AED]" : "text-slate-800"
                  }`}
                >
                  {link.name}
                </Link>
              )}
            </motion.div>
          ))}
          <motion.a
            href="https://tally.so/r/ODg90k"
            className="rounded-lg bg-[#7C3AED] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#6930d6]"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            transition={SPRING_SNAPPY}
          >
            Start a Project
          </motion.a>
        </nav>
      </motion.header>

      {/* Full-Screen Overlay Navbar with Framer Motion */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: "-100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "-100%" }}
            transition={{ duration: 0.4, ease: [0.32, 0.72, 0, 1] }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[#FEF7FF] px-6 py-8 font-sans"
          >
            {/* Header inside overlay maintaining exact header layout */}
            <div className="mx-auto flex w-[95%] max-w-2xl items-center justify-between py-3 pr-3">
              <Link href="/" onClick={() => setIsOpen(false)}>
                <Image src={Due} alt="DueSpace Logo" className="w-25 h-auto" />
              </Link>

              <motion.button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close navigation menu"
                className="cursor-pointer p-1 text-slate-800 hover:text-[#7C3AED] transition-colors"
                whileTap={{ scale: 0.9, rotate: 90 }}
                transition={SPRING_SNAPPY}
              >
                <FaXmark className="text-2xl" />
              </motion.button>
            </div>

            {/* Menu Links */}
            <div className="mx-auto my-auto flex w-[95%] max-w-2xl flex-col items-start space-y-6">
              <motion.span
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08, duration: 0.3, ease: EASE_OUT_EXPO }}
                className="font-space text-xs font-bold text-[#7C3AED] uppercase tracking-widest"
              >
                Navigation
              </motion.span>
              <ul className="w-full space-y-5">
                {navLinks.map((link, index) => (
                  <motion.li
                    key={link.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: 0.1 + index * 0.05,
                      duration: 0.35,
                      ease: EASE_OUT_EXPO,
                    }}
                    whileHover={{ x: 6 }}
                  >
                    {link.external ? (
                      <a
                        href={link.path}
                        onClick={() => setIsOpen(false)}
                        className="block text-3xl md:text-4xl font-bold text-slate-900 hover:text-[#7C3AED] transition-colors"
                      >
                        {link.name}
                      </a>
                    ) : (
                      <Link
                        href={link.path}
                        onClick={() => setIsOpen(false)}
                        className="block text-3xl md:text-4xl font-bold text-slate-900 hover:text-[#7C3AED] transition-colors"
                      >
                        {link.name}
                      </Link>
                    )}
                  </motion.li>
                ))}
              </ul>
            </div>

            {/* Footer inside overlay */}
            <div className="mx-auto flex w-[95%] max-w-2xl items-center justify-between border-t border-slate-200 pt-6 text-sm text-slate-500 font-sans">
              <p suppressHydrationWarning>© {year} DueSpace</p>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="text-[#7C3AED] font-medium hover:underline"
              >
                Close Menu
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
