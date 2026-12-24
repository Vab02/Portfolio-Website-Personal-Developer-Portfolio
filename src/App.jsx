import { MotionConfig } from 'framer-motion';
import AmbientBackground from './components/AmbientBackground';
import ScrollProgress from './components/ScrollProgress';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import LeetCode from './components/LeetCode';
import Education from './components/Education';
import Services from './components/Services';
import Inspiration from './components/Inspiration';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';
import RobotTourGuide from './components/RobotTourGuide';

function SectionDivider() {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8" aria-hidden="true">
      <div className="h-px w-full bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip bg-[#06070a] text-slate-100">
        <ScrollProgress />
        <AmbientBackground />
        <Navbar />
        <main className="relative z-10">
          <Hero />
          <SectionDivider />
          <About />
          <SectionDivider />
          <Skills />
          <SectionDivider />
          <Projects />
          <SectionDivider />
          <LeetCode />
          <SectionDivider />
          <Education />
          <SectionDivider />
          <Services />
          <SectionDivider />
          <Inspiration />
          <SectionDivider />
          <Contact />
        </main>
        <div className="relative z-10">
          <Footer />
        </div>
        <BackToTop />
        <RobotTourGuide />
      </div>
    </MotionConfig>
  );
}
