import { profile } from "@/constants/profile";
import MainNavigation from "./MainNavigation";
import MobileNavigation from "./MobileNavigation";

export default function Header() {
  const downloadResume = () => {
    window.open(profile.cvUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <header
      className="
        fixed inset-x-0 top-0 z-50
        border-b border-orange-950/5
        bg-[#faf6f1]/85
        backdrop-blur-xl
        transition-colors duration-300
      "
    >
      <div
        className="container mx-auto flex h-16 items-center px-4"
      >
        <MainNavigation downloadResume={downloadResume} />

        <div className="flex w-full items-center justify-between lg:hidden">
          <MobileNavigation downloadResume={downloadResume} />
        </div>
      </div>
    </header>
  );
}
