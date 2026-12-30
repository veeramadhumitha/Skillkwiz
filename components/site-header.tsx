"use client";

import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { usePathname } from "next/navigation";

export default function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };
  const pathname = usePathname();

  return (
    <div className="w-full fixed top-0 left-0 z-50">
      <nav className="flex flex-col w-full md:w-11/12 lg:w-4/5 xl:w-3/4 max-w-5xl mx-auto bg-[#335f92] text-white rounded-b-3xl shadow-md">
        <div className="flex items-center justify-between md:justify-center px-4 md:px-6 py-2">
          {/* Mobile Logo */}
          <Link
            href="/"
            className="flex items-center shrink-0 md:hidden py-1"
            aria-label="SkillKwiz Home"
          >
            <span className="inline-flex items-center bg-white rounded-xl px-2.5 py-1 shadow-sm">
              <Image
                src="/images/skillkwizz_logo.png"
                alt="SkillKwiz Logo"
                width={150}
                height={42}
                priority
                className="h-8 w-auto object-contain"
              />
            </span>
          </Link>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white focus:outline-none z-20 p-2"
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex md:items-center md:justify-between md:w-full gap-4">
            <Link
              href="/"
              className="flex items-center shrink-0 py-1"
              aria-label="SkillKwiz Home"
            >
              <span className="inline-flex items-center bg-white rounded-xl px-3 py-1.5 shadow-sm">
                <Image
                  src="/images/skillkwizz_logo.png"
                  alt="SkillKwiz Logo"
                  width={170}
                  height={48}
                  priority
                  className="h-8 lg:h-9 w-auto object-contain"
                />
              </span>
            </Link>

            <div className="flex items-center gap-1 lg:gap-2">
              <Link
                href="/"
                className={`relative group py-3 px-3 text-sm lg:text-base whitespace-nowrap transition-all ${
                  pathname === "/"
                    ? "text-yellow-400 font-semibold"
                    : "text-white hover:text-yellow-200"
                }`}
              >
                <span>Home</span>
                <span className="absolute left-0 bottom-0 w-full h-0.5 bg-gradient-to-r from-blue-600 to-yellow-400 transform scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100"></span>
              </Link>
              <Link
                href="/about"
                className={`relative group py-3 px-3 text-sm lg:text-base whitespace-nowrap transition-all ${
                  pathname === "/about"
                    ? "text-yellow-400 font-semibold"
                    : "text-white hover:text-yellow-200"
                }`}
              >
                <span>About Us</span>
                <span className="absolute left-0 bottom-0 w-full h-0.5 bg-gradient-to-r from-blue-600 to-yellow-400 transform scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100"></span>
              </Link>
              <Link
                href="/services"
                className={`relative group py-3 px-3 text-sm lg:text-base whitespace-nowrap transition-all ${
                  pathname === "/services"
                    ? "text-yellow-400 font-semibold"
                    : "text-white hover:text-yellow-200"
                }`}
              >
                <span>Services</span>
                <span className="absolute left-0 bottom-0 w-full h-0.5 bg-gradient-to-r from-blue-600 to-yellow-400 transform scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100"></span>
              </Link>
              <Link
                href="/blog"
                className={`relative group py-3 px-3 text-sm lg:text-base whitespace-nowrap transition-all ${
                  pathname === "/blog"
                    ? "text-yellow-400 font-semibold"
                    : "text-white hover:text-yellow-200"
                }`}
              >
                <span>Blog</span>
                <span className="absolute left-0 bottom-0 w-full h-0.5 bg-gradient-to-r from-blue-600 to-yellow-400 transform scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100"></span>
              </Link>
            </div>

            <Link
              href="/services?mode=signup"
              className="shrink-0 bg-[#f73e5d] text-white px-5 py-2 rounded-full text-sm lg:text-base font-medium hover:bg-opacity-90 transition-all whitespace-nowrap shadow-sm"
            >
              Sign Up
            </Link>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden flex flex-col items-center py-4 bg-[#335f92] rounded-b-3xl shadow-lg border-t border-white/15 transition-all duration-300 ease-in-out">
            <Link
              href="/"
              className={`relative group py-3 text-lg w-full text-center ${
                pathname === "/"
                  ? "text-yellow-400 font-semibold"
                  : "text-white"
              }`}
              onClick={() => setIsMenuOpen(false)}
            >
              <span>Home</span>
              <span className="absolute left-1/4 right-1/4 bottom-0 w-1/2 h-0.5 bg-gradient-to-r from-blue-600 to-yellow-400 transform scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100"></span>
            </Link>
            <Link
              href="/about"
              className={`relative group py-3 text-lg w-full text-center ${
                pathname === "/about"
                  ? "text-yellow-400 font-semibold"
                  : "text-white"
              }`}
              onClick={() => setIsMenuOpen(false)}
            >
              <span>About Us</span>
              <span className="absolute left-1/4 right-1/4 bottom-0 w-1/2 h-0.5 bg-gradient-to-r from-blue-600 to-yellow-400 transform scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100"></span>
            </Link>
            <Link
              href="/services"
              className={`relative group py-3 text-lg w-full text-center ${
                pathname === "/services"
                  ? "text-yellow-400 font-semibold"
                  : "text-white"
              }`}
              onClick={() => setIsMenuOpen(false)}
            >
              <span>Services</span>
              <span className="absolute left-1/4 right-1/4 bottom-0 w-1/2 h-0.5 bg-gradient-to-r from-blue-600 to-yellow-400 transform scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100"></span>
            </Link>
            <Link
              href="/blog"
              className={`relative group py-3 text-lg w-full text-center ${
                pathname === "/blog"
                  ? "text-yellow-400 font-semibold"
                  : "text-white"
              }`}
              onClick={() => setIsMenuOpen(false)}
            >
              <span>Blog</span>
              <span className="absolute left-1/4 right-1/4 bottom-0 w-1/2 h-0.5 bg-gradient-to-r from-blue-600 to-yellow-400 transform scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100"></span>
            </Link>
            <Link
              href="/services?mode=signup"
              className="mt-3 bg-[#f73e5d] text-white px-8 py-2.5 rounded-full text-base font-medium hover:bg-opacity-90 transition-all shadow-sm"
              onClick={() => setIsMenuOpen(false)}
            >
              Sign Up
            </Link>
          </div>
        )}
      </nav>
    </div>
  );
}
