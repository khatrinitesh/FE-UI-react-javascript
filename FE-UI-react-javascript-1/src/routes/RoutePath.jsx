import { Route, Routes } from "react-router-dom";
import ROUTES from "./path";
import { lazy, Suspense } from "react";
import PreloaderComponent from "../components/preloaderComponent/PreloaderComponent";
import ErrorBoundariesPage from "./../pages/errorBoundariesPage/ErrorBoundariesPage";

const Home = lazy(() => import("../pages/homePage/HomePage"));
const About = lazy(() => import("../pages/aboutPage/AboutPage"));
const Services = lazy(() => import("../pages/servicePage/ServicePage"));
const Contact = lazy(() => import("../pages/contactPage/ContactPage"));
import MainLayout from "./../layout/MainLayout";

const RoutePath = () => {
  return (
    <Suspense fallback={<PreloaderComponent />}>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path={ROUTES.HOME} element={<Home />} />
          <Route path={ROUTES.ABOUT} element={<About />} />
          <Route path={ROUTES.SERVICES} element={<Services />} />
          <Route path={ROUTES.CONTACT} element={<Contact />} />
        </Route>
        {/* Fallback route WITHOUT MainLayout */}
        <Route path={ROUTES.ERROR} element={<ErrorBoundariesPage />} />
      </Routes>
    </Suspense>
  );
};

export default RoutePath;
