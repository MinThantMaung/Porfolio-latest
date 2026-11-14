import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, MoveUpRight } from "lucide-react";
import { navLinks } from "@/constants/navigation";
import type { NavigationProps } from "@/type/navigation.types";


export default function MobileNavigation({ downloadResume }: NavigationProps) {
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

  return (
    <div className="w-full lg:hidden">
      {/* Mobile Header */}
      <div className="flex h-16 items-center justify-between">
        <a href="#home" className="flex items-center gap-3">
        <span className="h-9 w-0.75 rounded-full bg-orange-400" />
        <span className="flex flex-col">
          <span className="text-md font-semibold tracking-tight text-gray-900">
            Min Thant Maung
          </span>
        </span>
      </a>

        <Button
          ref={toggleRef}
          type="button"
          variant="ghost"
          size="icon"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          onClick={() => setIsOpen((prev) => !prev)}
          className="cursor-pointer hover:bg-orange-50 hover:text-orange-500"
        >
          {isOpen ? <X className="size-6" /> : <Menu className="size-6" />}
        </Button>
      </div>

      {isOpen && (
        <div
          id="mobile-menu"
          className="absolute inset-x-0 top-full border-b border-gray-200 bg-[#FAF9F6] px-4 pb-6 shadow-lg"
        >
          <nav
            aria-label="Mobile navigation"
            className="flex flex-col border-t border-gray-200 pt-3"
          >
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={handleClose}
                className="rounded-lg px-3 py-3 text-base font-medium text-foreground/75 transition-colors duration-200 hover:bg-orange-50 hover:text-orange-500"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <Button
            type="button"
            variant="outline"
            onClick={handleDownload}
            className="mt-4 h-11 w-full cursor-pointer rounded-lg border-orange-500 bg-transparent text-sm font-medium text-orange-500 transition-all duration-300 hover:bg-orange-500 hover:text-white"
          >
            Resume
            <MoveUpRight className="ml-1 size-4" />
          </Button>
        </div>
      )}
    </div>
  );
}
