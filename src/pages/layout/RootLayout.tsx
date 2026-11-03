import { Outlet } from "react-router-dom";
import Header from "../Header";
import Footer from "../Footer";

function RootLayout() {
  return (
    <div className={"flex flex-col bg-[#FAF9F6] min-h-dvh"}>
      <Header />
      <main className="mt-16 flex-1">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}

export default RootLayout;
