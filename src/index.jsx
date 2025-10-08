import React, { useState } from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import PageTransition from './components/PageTransition';
import RouteBackground from './components/Background/RouteBackground';
import { Navbar } from './components/Navbar';
import IntroScreen from './components/IntroScreen';
import Body from './pages/Body';
import ExcellencePage from './pages/ExcellencePage';
import Projects from './pages/Projects';
import Service from './pages/Service';
import About from './pages/About';
import Contact from './pages/Contact';
import ScrollRouter from './components/ScrollRouter';
import FooterPage from './pages/FooterPage';
import ProjectsDetail from './pages/ProjectsDetail';
import ServiceDetail from './pages/ServiceDetail';
import CustomCursor from './components/CustomCursor';

const ROUTES = ['/', '/excellence', '/service', '/service/:slug', '/projects', '/projects/:slug', '/about', '/contact', '/footer'];

const App = () => {
  const [showIntro, setShowIntro] = useState(true);

  const handleIntroComplete = () => {
    setShowIntro(false);
  };

  if (showIntro) {
    return <IntroScreen onComplete={handleIntroComplete} />;
  }

  return (
    <BrowserRouter>
      <ScrollRouter>
        <div className="container">
          <CustomCursor />
          <RouteBackground />
          <Navbar />
          <RouteTransitions />
        </div>
      </ScrollRouter>
    </BrowserRouter>
  );
};

const RouteTransitions = () => {
  const location = useLocation();
  const previousPathRef = React.useRef(location.pathname);
  const [dir, setDir] = React.useState(1);

  React.useEffect(() => {
    const prevPath = previousPathRef.current;
    const prevIdx = ROUTES.indexOf(prevPath);
    const nextIdx = ROUTES.indexOf(location.pathname);
    if (prevIdx !== -1 && nextIdx !== -1) {
      setDir(nextIdx >= prevIdx ? 1 : -1);
    } else {
      setDir(1);
    }
    previousPathRef.current = location.pathname;
  }, [location.pathname]);
  return (
    <div className="route-frame">
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<PageTransition dir={dir}><Body /></PageTransition>} />
          <Route path="/excellence" element={<PageTransition dir={dir}><ExcellencePage /></PageTransition>} />
          <Route path="/projects" element={<PageTransition dir={dir}><Projects /></PageTransition>} />
          <Route path="/projects/:slug" element={<PageTransition dir={dir}><ProjectsDetail /></PageTransition>} />
          <Route path="/service" element={<PageTransition dir={dir}><Service /></PageTransition>} />
          <Route path="/service/:slug" element={<PageTransition dir={dir}><ServiceDetail /></PageTransition>} />
          <Route path="/about" element={<PageTransition dir={dir}><About /></PageTransition>} />
          <Route path="/contact" element={<PageTransition dir={dir}><Contact /></PageTransition>} />
          <Route path="/footer" element={<PageTransition dir={dir}><FooterPage /></PageTransition>} />
        </Routes>
      </AnimatePresence>
    </div>
  );
};

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
