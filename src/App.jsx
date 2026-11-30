import { useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import ProjectInquiryModal from './components/ProjectInquiryModal';
import CaseStudyModal from './components/CaseStudyModal';
import HomePage from './pages/HomePage';
import WorkPage from './pages/WorkPage';

export default function App() {
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [selectedStudy, setSelectedStudy] = useState(null);

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="flex min-h-screen flex-col bg-[#F7F4EF] text-[#181715]">
        <Navbar onOpenInquiry={() => setInquiryOpen(true)} />

        <div className="flex-1">
          <Routes>
            <Route
              path="/"
              element={
                <HomePage
                  onSelectStudy={setSelectedStudy}
                  onOpenInquiry={() => setInquiryOpen(true)}
                />
              }
            />
            <Route
              path="/work"
              element={
                <WorkPage
                  onSelectStudy={setSelectedStudy}
                  onOpenInquiry={() => setInquiryOpen(true)}
                />
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>

        <Footer onOpenInquiry={() => setInquiryOpen(true)} />
      </div>

      <ProjectInquiryModal
        isOpen={inquiryOpen}
        onClose={() => setInquiryOpen(false)}
      />
      <CaseStudyModal
        study={selectedStudy}
        onClose={() => setSelectedStudy(null)}
        onInquire={() => setInquiryOpen(true)}
      />
    </BrowserRouter>
  );
}
