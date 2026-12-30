import { lazy, Suspense } from "react";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
const About = lazy(() => import("@/components/About"));
const Projects = lazy(() => import("@/components/Projects"));
const Skills = lazy(() => import("@/components/Skills"));
const Certificates = lazy(() => import("@/components/Certificates"));
const Contact = lazy(() => import("@/components/Contact"));
const Footer = lazy(() => import("@/components/Footer"));
const ScrollRunnerBar = lazy(() => import("@/components/ScrollRunnerBar"));

const Index = () => {
  return (
    <div className="min-h-screen bg-gruvbox-bg">
      <Navigation />
      <Hero />
      <Suspense fallback={null}>
        <About />
        <Projects />
        <Skills />
        <Certificates />
        <Contact />
        <Footer />
        <ScrollRunnerBar />
      </Suspense>
    </div>
  );
};

export default Index;
