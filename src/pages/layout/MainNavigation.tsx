import { NavLink } from "react-router-dom";
import { FileUser } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { useTranslation } from "react-i18next";

import { navLinks } from "@/constants/navigation";
import type { NavigationProps } from "@/type/navigation.types";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import ThemeToggle from "@/components/ThemeToggle";

export default function MainNavigation({ downloadResume }: NavigationProps) {
  const { t } = useTranslation();

  const iconClass = "size-[18px] transition-colors duration-200";

  const iconLinkClass =
    "flex items-center justify-center text-zinc-700 dark:text-zinc-300 transition-colors duration-200 hover:text-zinc-950 dark:hover:text-zinc-100";

  return (
    <nav
      aria-label="Main navigation"
      className="hidden w-full items-center justify-between lg:flex"
    >
      {/* Logo */}
      <NavLink to="/" aria-label="Go to homepage">
        <img
          src="/mtm.gif"
          alt="Min Thant Maung"
          className="h-12 w-auto object-contain invert dark:invert-0"
        />
      </NavLink>

      <div className="flex items-center gap-7">
        {/* Page links */}
        {navLinks.map((link) => (
          <NavLink
            key={link.href}
            to={link.href}
            end={link.href === "/"}
            className={({ isActive }) =>
              `text-sm transition-colors duration-200 ${
                isActive
                  ? "font-medium text-zinc-950 dark:text-zinc-100"
                  : "text-zinc-700 dark:text-zinc-300 hover:text-zinc-800 dark:hover:text-zinc-200"
              }`
            }
          >
            {t(link.label)}
          </NavLink>
        ))}

        {/* Divider */}
        <span className="h-4 w-px bg-zinc-200 dark:bg-zinc-800" />

        {/* Social icons */}
        <div className="flex items-center gap-5">
          {/* Resume */}
          <button
            type="button"
            onClick={downloadResume}
            aria-label={t("navigation.resume")}
            title={t("navigation.resume")}
            className={`${iconLinkClass} cursor-pointer`}
          >
            <FileUser className={iconClass} />
          </button>

          {/* GitHub */}
          <a
            href="https://github.com/MinThantMaung"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            title="GitHub"
            className={iconLinkClass}
          >
            <FaGithub className={iconClass} />
          </a>

          {/* LinkedIn */}
          <a
            href="https://linkedin.com/in/min-thant-maung-2620411b3"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            title="LinkedIn"
            className={iconLinkClass}
          >
            <FaLinkedin className={iconClass} />
          </a>

          {/* Language switcher */}
          <LanguageSwitcher />
          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
}
