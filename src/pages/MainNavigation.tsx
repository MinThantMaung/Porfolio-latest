import { Button } from "@/components/ui/button";
import type { NavigationProps } from "@/type/navigation.types";
import { navLinks } from "@/constants/navigation";
import { MoveUpRight } from "lucide-react";

export default function MainNavigation({ downloadResume }: NavigationProps) {
  return (
    <nav className="hidden w-full items-center justify-between lg:flex" aria-label="Main navigation">
      <a href="#home" className="flex items-center gap-3">
        <span className="h-9 w-0.75 rounded-full bg-orange-400" />
        <span className="flex flex-col">
          <span className="text-lg font-semibold tracking-tight text-gray-900">
            Min Thant Maung
          </span>
        </span>
      </a>

      <div className="flex items-center gap-12">
        {navLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className="text-sm font-medium text-foreground/75 transition-colors duration-200 hover:text-orange-500"
          >
            {link.label}
          </a>
        ))}
      </div>

      <Button
        variant="outline"
        className="group rounded-lg border border-orange-500 bg-transparent px-5 text-sm font-medium text-orange-500 transition-colors duration-300 hover:cursor-pointer hover:bg-orange-500 hover:text-white"
        onClick={downloadResume}
      >
        Resume
        <MoveUpRight className="ml-1 size-4 transition-transform duration-300 ease-out group-hover:-translate-y-1 group-hover:translate-x-1" />
      </Button>
    </nav>
  );
}
