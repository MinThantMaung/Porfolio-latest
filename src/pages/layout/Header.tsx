
import MainNavigation from "./MainNavigation";
import MobileNavigation from "./MobileNavigation";

export default function Header() {
  const downloadResume = () => {
    window.open("https://drive.google.com/file/d/1233dwNFfWXYsnnhkFrgItWveZGu5WHRj/view?usp=sharing", "_blank", "noopener,noreferrer");
  };

  return (
    <header
      className="
        fixed inset-x-0 top-0 z-50
        border-b border-zinc-800/30
        bg-[#090a0c]/80
        backdrop-blur-md
        transition-colors duration-300
      "
    >
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center px-5 sm:px-8">
        <MainNavigation downloadResume={downloadResume} />

        <div className="flex w-full items-center justify-between lg:hidden">
          <MobileNavigation downloadResume={downloadResume} />
        </div>
      </div>
    </header>
  );
}
