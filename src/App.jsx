import { lazy, Suspense, useEffect } from "react";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Services from "./components/Services.jsx";
import Work from "./components/Work.jsx";
import Process from "./components/Process.jsx";
import About from "./components/About.jsx";
import Reviews from "./components/Reviews.jsx";
import FAQ from "./components/FAQ.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import SmoothScroll from "./components/SmoothScroll.jsx";
import CursorSpotlight from "./components/CursorSpotlight.jsx";
import DotGrid from "./components/DotGrid.jsx";
import ProjectTour from "./pages/ProjectTour.jsx";
import useHashRoute from "./hooks/useHashRoute.js";

// three.js is large; load it after first paint so the page appears instantly.
const HeroCanvas = lazy(() => import("./components/HeroCanvas.jsx"));

export default function App() {
  const route = useHashRoute();
  const tour = route.page === "project";

  // Returning home from a tour: land on the section named in the hash (e.g. #work).
  useEffect(() => {
    if (tour) return;
    const id = window.location.hash;
    if (!id || id.startsWith("#/")) return;
    const raf = requestAnimationFrame(() => document.querySelector(id)?.scrollIntoView());
    return () => cancelAnimationFrame(raf);
  }, [tour]);

  return (
    <>
      <SmoothScroll />
      <DotGrid />
      <CursorSpotlight />
      <Navbar tour={tour} />
      {tour ? (
        <ProjectTour slug={route.slug} />
      ) : (
        <main>
          <Hero
            canvas={
              <Suspense fallback={null}>
                <HeroCanvas />
              </Suspense>
            }
          />
          <Services />
          <Work />
          <Process />
          <About />
          <Reviews />
          <FAQ />
          <Contact />
        </main>
      )}
      <Footer />
    </>
  );
}
