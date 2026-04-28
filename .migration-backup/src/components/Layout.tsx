import { Outlet, useLocation } from "react-router-dom";
import { useEffect } from "react";
import SiteNav from "./SiteNav";
import SiteFooter from "./SiteFooter";
import SideRails from "./SideRails";
import CustomCursor from "./CustomCursor";
import UnicornBackground from "./UnicornBackground";
import MotionToggle from "./MotionToggle";

export default function Layout() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col relative bg-transparent">
      <UnicornBackground />
      <CustomCursor />
      <div className="relative z-20 lg:hidden">
        <SiteNav />
      </div>
      <div className="relative z-20">
        <SideRails />
      </div>
      <main key={pathname} className="relative z-10 flex-1 pt-16 lg:pt-0 lg:px-8 page-enter">
        <Outlet />
      </main>
      <div className="relative z-10">
        <SiteFooter />
      </div>
      <MotionToggle />
    </div>
  );
}
