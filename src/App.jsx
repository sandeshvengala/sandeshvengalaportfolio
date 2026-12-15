import { AnimatePresence, motion } from 'framer-motion';
import { useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { MotionStage, ScrollProgressBar } from './components/MotionPrimitives';
import Home from './pages/Home';
import About from './pages/About';
import Resume from './pages/Resume';
import Projects from './pages/Projects';
import GraphicDesigning from './pages/GraphicDesigning';
import WebProjects from './pages/WebProjects';
import ProjectDetails from './pages/ProjectDetails';
import Contact from './pages/Contact';
import AdminInbox from './pages/AdminInbox';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);

  return null;
}

export default function App() {
  const location = useLocation();

  return (
    <div className="relative flex min-h-screen flex-col bg-paper text-ink transition-colors duration-300 dark:bg-ink dark:text-paper">
      <ScrollProgressBar />
      <MotionStage />
      <ScrollToTop />
      <Navbar />
      <main className="flex-1 pt-16">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <Routes location={location}>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/resume" element={<Resume />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/projects/graphic-designing" element={<GraphicDesigning />} />
              <Route path="/projects/web-projects" element={<WebProjects />} />
              <Route path="/projects/:slug" element={<ProjectDetails />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/admin-inbox" element={<AdminInbox />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  );
}
