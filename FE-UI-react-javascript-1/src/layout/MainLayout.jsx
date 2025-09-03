import { Outlet } from "react-router-dom";
import HeaderSection from "./headerSection/HeaderSection";
import FooterSection from "./footerSection/FooterSection";

const MainLayout = () => {
  return (
    <div className="appLayout h-dvh grid grid-rows-[auto_1fr_auto]">
      <HeaderSection />
      <div className="mainContent">
        <Outlet />
      </div>
      <FooterSection />
    </div>
  );
};

export default MainLayout;
