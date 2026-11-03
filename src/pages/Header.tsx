import MainNavigation from "./MainNavigation";
import MobileNavigation from "./MobileNavigatin";

export default function Header() {
  const cvUrl =
    "https://drive.google.com/file/d/1RHZ70hbNaDx6DMejMmldb9bcMn9blk55/view?usp=sharing";

  const downloadResume = () => {
    window.open(cvUrl, "_blank", "noopener,noreferrer");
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
      <nav
        aria-label="Main navigation"
        className="container mx-auto flex h-16 items-center px-4"
      >
        <MainNavigation downloadResume={downloadResume} />

        <div className="flex w-full items-center justify-between lg:hidden">
          <MobileNavigation downloadResume={downloadResume} />
        </div>
      </nav>
    </header>
  );
}
