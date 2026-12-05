"use client";

import { useState } from "react";
import { profile } from "@/lib/data";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    "about",
    "skills",
    "education",
    "projects",
    "contact",
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50">
      <nav
        className="
        backdrop-blur-xl
        bg-black/30
        border-b
        border-white/10
        "
      >
        <div
          className="
          max-w-7xl
          mx-auto
          px-6
          py-4
          flex
          items-center
          justify-between
          "
        >
          <a
            href="#"
            className="
            text-cyan-400
            font-bold
            text-xl
            "
          >
            {profile.name}
          </a>

          <div className="hidden md:flex gap-8">
            {links.map((link) => (
              <a
                key={link}
                href={`#${link}`}
                className="
                text-gray-300
                hover:text-cyan-400
                transition
                "
              >
                {link.charAt(0).toUpperCase() +
                  link.slice(1)}
              </a>
            ))}
          </div>

          <button
            onClick={() =>
              setMenuOpen(!menuOpen)
            }
            className="
            md:hidden
            text-white
            text-2xl
            "
          >
            ☰
          </button>
        </div>

        {menuOpen && (
          <div
            className="
            md:hidden
            bg-black/90
            border-t
            border-white/10
            "
          >
            {links.map((link) => (
              <a
                key={link}
                href={`#${link}`}
                onClick={() =>
                  setMenuOpen(false)
                }
                className="
                block
                px-6
                py-4
                border-b
                border-white/10
                text-gray-300
                "
              >
                {link.charAt(0).toUpperCase() +
                  link.slice(1)}
              </a>
            ))}
          </div>
        )}
      </nav>
    </header>
  );
}
