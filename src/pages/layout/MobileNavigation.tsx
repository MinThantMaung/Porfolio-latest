import { useEffect, useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, FileUser } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { useTranslation } from "react-i18next";

import { navLinks } from "@/constants/navigation";
import type { NavigationProps } from "@/type/navigation.types";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import ThemeToggle from "@/components/ThemeToggle";

export default function MobileNavigation({ downloadResume }: NavigationProps) {
  const { t } = useTranslation();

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
    "flex size-10 items-center justify-center rounded-md text-zinc-600 dark:text-zinc-400 transition-colors hover:bg-zinc-200 dark:hover:bg-zinc-800 hover:text-zinc-950 dark:hover:text-zinc-100";

  return (
    <div className="w-full lg:hidden">
      {/* Mobile header */}
      <div className="flex h-16 items-center justify-between">
        <Link to="/" aria-label={t("navigation.home")} onClick={handleClose}>
          <img
            src="/mtm.gif"
            alt="Min Thant Maung"
            className="h-12 w-auto object-contain invert dark:invert-0"
          />
        </Link>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            ref={toggleRef}
            type="button"
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            onClick={() => setIsOpen((prev) => !prev)}
            className="cursor-pointer rounded-md p-2 text-zinc-600 dark:text-zinc-400 transition-colors hover:bg-zinc-200 dark:hover:bg-zinc-800 hover:text-zinc-950 dark:hover:text-white"
          >
            {isOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {isOpen && (
        <div
          id="mobile-menu"
          className="absolute inset-x-0 top-full z-50 border-b border-zinc-300 dark:border-zinc-800 bg-page px-5 pb-5 shadow-xl"
        >
          <nav
            aria-label="Mobile navigation"
            className="mx-auto flex max-w-2xl flex-col gap-1 border-t border-zinc-300 dark:border-zinc-800 pt-4"
          >
            {/* Navigation links */}
            {navLinks.map((link) => (
              <NavLink
                key={link.href}
                to={link.href}
                end={link.href === "/"}
                onClick={handleClose}
                className={({ isActive }) =>
                  `rounded-md px-3 py-3 text-sm transition-colors ${
                    isActive
                      ? "bg-zinc-200/60 dark:bg-zinc-800/60 font-medium text-zinc-950 dark:text-zinc-100"
                      : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200/40 dark:hover:bg-zinc-800/40 hover:text-zinc-950 dark:hover:text-white"
                  }`
                }
              >
                {t(link.label)}
              </NavLink>
            ))}

            {/* Footer: Social links + Language */}
            <div className="mt-4 flex items-center justify-between gap-3 border-t border-zinc-300 dark:border-zinc-800 pt-4">
              <div className="flex items-center gap-3">
                {/* Resume */}
                <button
                  type="button"
                  onClick={handleDownload}
                  aria-label={t("navigation.resume")}
                  title={t("navigation.resume")}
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

              <LanguageSwitcher onLanguageChange={handleClose} />
            </div>
          </nav>
        </div>
      )}
    </div>
  );
}
