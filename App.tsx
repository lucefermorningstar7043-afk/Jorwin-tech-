
import React, { useState, useEffect } from 'react';
import { Layout } from './components/Layout';
import { AIAssistant } from './components/AIAssistant';
import { ConsultationModal } from './components/ConsultationModal';
import { Home } from './pages/Home';
import { Services } from './pages/Services';
import { About } from './pages/About';
import { Careers } from './pages/Careers';
import { Contact } from './pages/Contact';
import { Legal } from './pages/Legal';
import { Page } from './types';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>(Page.Home);
  const [isConsultModalOpen, setIsConsultModalOpen] = useState(false);

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  const renderPage = () => {
    switch (currentPage) {
      case Page.Home: return <Home onConsultClick={() => setIsConsultModalOpen(true)} />;
      case Page.Services: return <Services />;
      case Page.About: return <About />;
      case Page.Careers: return <Careers />;
      case Page.Contact: return <Contact />;
      case Page.Privacy:
      case Page.Terms:
      case Page.Cookie:
      case Page.Disclaimer:
        return <Legal type={currentPage as any} />;
      default: return <Home onConsultClick={() => setIsConsultModalOpen(true)} />;
    }
  };

  return (
    <Layout 
      currentPage={currentPage} 
      onPageChange={setCurrentPage}
      onConsultClick={() => setIsConsultModalOpen(true)}
    >
      {renderPage()}
      <AIAssistant />
      <ConsultationModal 
        isOpen={isConsultModalOpen} 
        onClose={() => setIsConsultModalOpen(false)} 
      />
    </Layout>
  );
};

export default App;
