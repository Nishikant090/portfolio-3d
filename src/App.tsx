import { lazy, Suspense } from "react";
import { ScrollProgress } from "./components/ScrollProgress";
import { Nav } from "./components/Nav";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Skills } from "./components/Skills";
import { Projects } from "./components/Projects";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

/* The WebGL scene (three + drei) is the bulk of the bundle — load it
   separately so the page content paints immediately. */
const BackgroundScene = lazy(() =>
  import("./components/BackgroundScene").then((m) => ({ default: m.BackgroundScene })),
);

export default function App() {
  return (
    <>
      {!new URLSearchParams(window.location.search).has("nogl") && (
        <Suspense fallback={<div className="bg-fallback" aria-hidden="true" />}>
          <BackgroundScene />
        </Suspense>
      )}
      <div className="bg-vignette" aria-hidden="true" />
      <ScrollProgress />

      <div className="app">
        <Nav />
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
}
