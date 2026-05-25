"use client";
import React, { useState } from "react";
import { Equal, Instagram, X } from "lucide-react";
import ArrowLeft from "../icons/ArrowLeft";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";

const navLinks = [
  { label: "portfolio", href: "/portfolio" },
  {
    label: "instagram",
    href: "https://www.instagram.com/chidaluobiakwala/",
    external: true,
  },
  { label: "digitals", href: "#" },
  { label: "video", href: "#" },
  { label: "shows", href: "#" },
];

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleBack = () => {
    if (window.history.length > 2) {
      router.back();
    } else {
      router.push("/");
    }
  };

  const closeMenu = () => setMenuOpen(false);

  const showBackButton = pathname !== "/";

  return (
    <>
      <div className="p-2 lg:border-0 lg:px-10 lg:pt-5 border-b-[1px] border-gray-500 fixed top-0 left-0 z-10 w-full bg-black">
        <section className="flex items-center justify-between max-w-7xl mx-auto">
          <div className="flex items-center gap-5">
            {showBackButton && (
              <button
                onClick={handleBack}
                className="group hover:scale-110 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-white/50 rounded-full p-1"
                aria-label="Go back"
              >
                <ArrowLeft
                  width={30}
                  height={30}
                  className="text-white group-hover:text-gray-300 transition-colors duration-200"
                />
              </button>
            )}
            <span className="uppercase font-bold lg:text-3xl"></span>
          </div>

          <div className="flex items-center gap-5 lg:gap-20">
            <Link
              href="https://www.instagram.com/chidaluobiakwala/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <Instagram className="size-7 hover:scale-110 hover:text-gray-300 transition-all duration-200" />
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              className="hover:scale-110 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-white/50 rounded-full p-1"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
            >
              {menuOpen ? (
                <X className="size-10 hover:text-gray-300 transition-all duration-200" />
              ) : (
                <Equal className="size-10 hover:text-gray-300 transition-all duration-200" />
              )}
            </button>
          </div>
        </section>
      </div>

      {menuOpen && (
        <div
          className="fixed inset-0 z-20 bg-black/95 flex flex-col items-center justify-center"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
        >
          <button
            type="button"
            onClick={closeMenu}
            className="absolute top-5 right-5 p-2 hover:scale-110 transition-all duration-200"
            aria-label="Close menu"
          >
            <X className="size-10 hover:text-gray-300" />
          </button>
          <nav className="flex flex-col items-center gap-8 uppercase text-2xl font-extrabold tracking-tighter">
            {navLinks.map((link) =>
              link.external ? (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={closeMenu}
                  className="hover:text-gray-300 transition-colors duration-200"
                >
                  {link.label}
                </a>
              ) : (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={closeMenu}
                  className="hover:text-gray-300 transition-colors duration-200"
                >
                  {link.label}
                </Link>
              )
            )}
          </nav>
        </div>
      )}
    </>
  );
}
