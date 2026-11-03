import { FaGithub } from "react-icons/fa";
import { ArrowUp, ArrowUpRight } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-gray-200 bg-[#FAF9F6]">
      <div className="container mx-auto px-5 py-7 sm:px-6 sm:py-6">
        {/* Mobile Footer */}
        <div className="flex flex-col gap-6 sm:hidden">
          <div className="flex items-center justify-between">
            <div className="flex flex-col gap-1">
              <a href="#home" className="flex items-center gap-3">
                <span className="flex flex-col">
                  <span className="text-lg font-semibold tracking-tight text-gray-900">
                    Min Thant Maung
                  </span>
                </span>
              </a>

              <p className="text-xs text-gray-500">
                Building things for the web.
              </p>
            </div>

            <a
              href="https://github.com/MinThantMaung"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit my GitHub profile"
              className="flex size-11 items-center justify-center rounded-xl border border-gray-200 bg-white text-gray-800 transition-colors duration-200 hover:border-orange-500 hover:text-orange-500"
            >
              <FaGithub className="size-5" />
            </a>
          </div>

          <div className="flex items-center justify-between gap-3 border-t border-gray-200 pt-5">
            <p className="text-xs text-gray-500">
              © {currentYear} Min Thant Maung
            </p>

            <a
              href="#home"
              className="flex shrink-0 items-center gap-1 text-xs font-medium text-gray-500 transition-colors hover:text-orange-500"
            >
              Back to top
              <ArrowUp className="size-3.5" />
            </a>
          </div>
        </div>

        {/* Desktop Footer */}
        <div className="hidden min-h-16 items-center justify-between sm:flex">
          <div className="flex flex-col gap-1">
            <p className="text-sm font-bold text-gray-900">
              Min Thant Maung
              <span className="text-orange-500">.</span>
            </p>

            <p className="text-xs text-gray-500">
              © {currentYear} All rights reserved.
            </p>
          </div>

          {/* Desktop Links */}
          <div className="flex items-center gap-6">
            <a
              href="https://github.com/MinThantMaung"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit my GitHub profile"
              className="group flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-gray-600 transition-colors duration-200 hover:bg-orange-50 hover:text-orange-500"
            >
              <FaGithub className="size-5" />
              <span>GitHub</span>
              <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>

            <div className="h-5 w-px bg-gray-200" />

            <a
              href="#home"
              className="group flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-gray-600 transition-colors duration-200 hover:bg-orange-50 hover:text-orange-500"
            >
              <span>Back to top</span>
              <ArrowUp className="size-4 transition-transform duration-200 group-hover:-translate-y-1" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
