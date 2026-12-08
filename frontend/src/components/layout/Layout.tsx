import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import StageBackdrop from "../brand/StageBackdrop";

export default function Layout() {
  return (
    <div className="relative min-h-screen disco-background text-ignitia-cream">
      <StageBackdrop />

      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar />

        <main className="flex-1 pt-20">
          <Outlet />
        </main>

        <Footer />
      </div>
    </div>
  );
}
