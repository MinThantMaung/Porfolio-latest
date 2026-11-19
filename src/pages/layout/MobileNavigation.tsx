
import { useEffect, useRef, useState } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X, FileUser } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

import { navLinks } from "@/constants/navigation";
import type { NavigationProps } from "@/type/navigation.types";

export default function MobileNavigation({
  downloadResume,
}: NavigationProps) {
  const [isOpen, setIsOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

useEffect(() => {
  if (!isOpen) return;

  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key === "Escape") {
      setIsOpen(false);
      toggleRef.current?.focus();
    }
  };

  document.addEventListener("keydown", handleKeyDown);

  return () => {
    document.removeEventListener("keydown", handleKeyDown);
  };
}, [isOpen]);

  const handleClose = () => setIsOpen(false);

  const handleDownload = () => {
    downloadResume();
    handleClose();
  };

  const iconLinkClass =
    "flex size-10 items-center justify-center rounded-md text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-zinc-100";

  return (
    <div className="w-full lg:hidden">
      {/* Mobile header */}
      <div className="flex h-16 items-center justify-between">
        <NavLink
          to="/"
          aria-label="Go to homepage"
          onClick={handleClose}
        >
          <img
            src="/mtm.gif"
            alt="Min Thant Maung"
            className="h-12 w-auto object-contain"
          />
        </NavLink>

        <button
          type="button"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          onClick={() => setIsOpen((prev) => !prev)}
          className="cursor-pointer rounded-md p-2 text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-white"
        >
          {isOpen ? (
            <X className="size-5" />
          ) : (
            <Menu className="size-5" />
          )}
        </button>
      </div>

      {/* Dropdown menu */}
      {isOpen && (
        <div
          id="mobile-menu"
          className="absolute inset-x-0 top-full z-50 border-b border-zinc-800 bg-[#090a0c] px-5 pb-5 shadow-xl"
        >
          <nav
            aria-label="Mobile navigation"
            className="mx-auto flex max-w-2xl flex-col gap-1 border-t border-zinc-800 pt-4"
          >
            {/* Page navigation */}
            {navLinks.map((link) => (
              <NavLink
                key={link.href}
                to={link.href}
                end={link.href === "/"}
                onClick={handleClose}
                className={({ isActive }) =>
                  `rounded-md px-3 py-3 text-sm transition-colors ${
                    isActive
                      ? "bg-zinc-800/60 font-medium text-zinc-100"
                      : "text-zinc-400 hover:bg-zinc-800/40 hover:text-white"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}

            {/* Social links */}
            <div className="mt-4 flex items-center gap-3 border-t border-zinc-800 pt-4">
              {/* Resume */}
              <button
                type="button"
                onClick={handleDownload}
                aria-label="View resume"
                title="Resume"
                className={`${iconLinkClass} cursor-pointer`}
              >
                <FileUser className="size-5" />
              </button>

              {/* GitHub */}
              <a
                href="https://github.com/MinThantMaung"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                title="GitHub"
                onClick={handleClose}
                className={iconLinkClass}
              >
                <FaGithub className="size-5" />
              </a>

              {/* LinkedIn */}
              <a
                href="https://linkedin.com/in/min-thant-maung-2620411b3"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                title="LinkedIn"
                onClick={handleClose}
                className={iconLinkClass}
              >
                <FaLinkedin className="size-5" />
              </a>
            </div>
          </nav>
        </div>
      )}
    </div>
  );
}
