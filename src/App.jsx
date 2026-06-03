import React, { Suspense, lazy } from "react";
import "./App.css";
import Header from "./components/Header";
import Footer from "./components/Footer";

// Lazy load heavier sections to reduce initial bundle
const Hero = lazy(() => import("./components/Hero"));
const About = lazy(() => import("./components/About"));
const Skills = lazy(() => import("./components/Skills"));
const Projects = lazy(() => import("./components/Projects"));
const Contact = lazy(() => import("./components/Contact"));

// Static data moved out of render for stability and faster reconciliation
const aboutBio =
  "Xin chào! Mình là một lập trình viên Front-end. Mình thích xây dựng giao diện responsive và tối ưu trải nghiệm người dùng.";
const skillsData = {
  Frontend: ["HTML", "CSS", "JavaScript", "React", "Vite"],
  "Tools & Others": ["Git", "Figma", "Responsive Design"],
};

// centralize repeated identity strings
const NAME = "Trương Tiến Minh";
const ROLE = "Frontend Developer";

function LoadingFallback({ text = "Đang tải..." }) {
  return (
    <div style={{ padding: 28, textAlign: "center", color: "var(--muted)" }}>
      {text}
    </div>
  );
}

function App() {
  return (
    <div className="app-root">
      <Header />

      <Suspense fallback={<LoadingFallback text="Đang tải giao diện..." />}>
        <Hero name={NAME} role={ROLE} />

        <main>
          <About bio={aboutBio} />
          <Skills skills={skillsData} />
          <Projects />
          <Contact />
        </main>
      </Suspense>

      <Footer />
    </div>
  );
}

export default App;
