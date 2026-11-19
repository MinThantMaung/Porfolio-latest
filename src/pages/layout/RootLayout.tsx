import { Outlet } from "react-router-dom";
import Header from "../Header";
import { Toaster } from "@/components/ui/sonner";

function RootLayout() {
  return (
    <div className="portfolio-background flex min-h-dvh flex-col text-zinc-300">
      <Header />

      <main className="mx-auto mt-16 w-full max-w-3xl flex-1 px-5 py-12 sm:px-8 sm:py-16">
        <Outlet />
      </main>

      {/* <Footer /> */}

      <Toaster richColors position="top-right" />
    </div>
  );
}

export default RootLayout;