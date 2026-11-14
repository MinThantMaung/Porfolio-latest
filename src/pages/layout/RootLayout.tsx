import { Outlet } from "react-router-dom";
import Header from "../Header";
import Footer from "../Footer";
import { Toaster } from "@/components/ui/sonner";

function RootLayout() {
  return (
    <div className={"flex flex-col bg-[#FAF9F6] min-h-dvh"}>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-white focus:p-3 focus:text-black"
      >
        Skip to content
      </a>
      <Header />
      <main id="main-content" tabIndex={-1} className="mt-16 flex-1">
        <Outlet />
      </main>

      <Footer />
      <Toaster richColors position="top-right" />
    </div>
  );
}

export default RootLayout;
