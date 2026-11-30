import React, { useState, useEffect, Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import EnquiryModal from './components/EnquiryModal';
import useIsMobile from './hooks/useIsMobile';

// Mobile vertical full-screen card pages
import MobileHomeCards from './components/mobile/MobileHomeCards';
import MobileAboutCards from './components/mobile/MobileAboutCards';
import MobileProductsCards from './components/mobile/MobileProductsCards';
import MobileServicesCards from './components/mobile/MobileServicesCards';
import MobileQualityCards from './components/mobile/MobileQualityCards';
import MobileContactCards from './components/mobile/MobileContactCards';

const DevWordPressBlockReference = import.meta.env.DEV
  ? lazy(() => import('./components/WordPressBlockReference'))
  : null;

// Desktop & Tablet Pages (plus mobile detail routes)
import Home from './pages/Home';
import About from './pages/About';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import Quality from './pages/Quality';
import Contact from './pages/Contact';
import Services from './pages/Services';
import ServiceDetail from './pages/ServiceDetail';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant'
    });
  }, [pathname]);

  return null;
}

function MobileCardPage({ children }) {
  return (
    <div>
      {children}
      <div className="bg-[#183D32] border-t border-[#295F50] px-4 py-3 flex items-center justify-between">
        <span className="text-xs text-[#E3EADF] font-medium">
          Swipe up for cards
        </span>
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#D49B28] text-[#102B23] text-xs font-bold cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-white"
        >
          <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Back to Cards</span>
        </button>
      </div>
    </div>
  );
}

function AppShell({ onOpenEnquiry }) {
  const isMobile = useIsMobile();

  const scrollToFooter = () => {
    const footer = document.querySelector('footer');
    if (footer) footer.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#292D28] font-sans antialiased selection:bg-[#D49B28]/25 selection:text-[#183D32]">
      {/* Global Navigation */}
      <Navbar onOpenEnquiry={onOpenEnquiry} />

      {/* Dynamic Page Views */}
      <main className="flex-grow">
        <Routes>
          <Route
            path="/"
            element={
              isMobile ? (
                <MobileCardPage>
                  <MobileHomeCards onOpenEnquiry={onOpenEnquiry} onReachEnd={scrollToFooter} />
                </MobileCardPage>
              ) : (
                <Home onOpenEnquiry={onOpenEnquiry} />
              )
            }
          />
          <Route
            path="/about"
            element={
              isMobile ? (
                <MobileCardPage>
                  <MobileAboutCards onReachEnd={scrollToFooter} />
                </MobileCardPage>
              ) : (
                <About onOpenEnquiry={onOpenEnquiry} />
              )
            }
          />
          <Route
            path="/products"
            element={
              isMobile ? (
                <MobileCardPage>
                  <MobileProductsCards onReachEnd={scrollToFooter} />
                </MobileCardPage>
              ) : (
                <Products onOpenEnquiry={onOpenEnquiry} />
              )
            }
          />
          <Route path="/products/:id" element={<ProductDetail onOpenEnquiry={onOpenEnquiry} />} />
          <Route
            path="/services"
            element={
              isMobile ? (
                <MobileCardPage>
                  <MobileServicesCards onReachEnd={scrollToFooter} />
                </MobileCardPage>
              ) : (
                <Services onOpenEnquiry={onOpenEnquiry} />
              )
            }
          />
          <Route path="/services/:id" element={<ServiceDetail onOpenEnquiry={onOpenEnquiry} />} />
          <Route path="/wholesale" element={<Navigate to="/services" replace />} />
          <Route
            path="/quality"
            element={
              isMobile ? (
                <MobileCardPage>
                  <MobileQualityCards onOpenEnquiry={onOpenEnquiry} onReachEnd={scrollToFooter} />
                </MobileCardPage>
              ) : (
                <Quality onOpenEnquiry={onOpenEnquiry} />
              )
            }
          />
          <Route
            path="/contact"
            element={
              isMobile ? (
                <MobileCardPage>
                  <MobileContactCards onReachEnd={scrollToFooter} />
                </MobileCardPage>
              ) : (
                <Contact onOpenEnquiry={onOpenEnquiry} />
              )
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      {/* Global Footer */}
      <Footer onOpenEnquiry={onOpenEnquiry} />
    </div>
  );
}

export default function App() {
  const [isEnquiryModalOpen, setIsEnquiryModalOpen] = useState(false);
  const [enquiryProduct, setEnquiryProduct] = useState('');
  const [enquiryType, setEnquiryType] = useState('Wholesale Enquiry');

  const handleOpenEnquiry = (productOrSubject = '', type = 'Wholesale Enquiry') => {
    setEnquiryProduct(productOrSubject);
    setEnquiryType(type);
    setIsEnquiryModalOpen(true);
  };

  const handleCloseEnquiry = () => {
    setIsEnquiryModalOpen(false);
  };

  return (
    <Router>
      <ScrollToTop />
      <AppShell onOpenEnquiry={handleOpenEnquiry} />

      {/* Global Wholesale Enquiry Modal */}
      <EnquiryModal
        isOpen={isEnquiryModalOpen}
        onClose={handleCloseEnquiry}
        initialProduct={enquiryProduct}
        defaultType={enquiryType}
      />

      {/* Internal WordPress Kadence / Gutenberg Block Architecture Blueprint (development builds only) */}
      {import.meta.env.DEV && DevWordPressBlockReference && (
        <Suspense fallback={null}>
          <DevWordPressBlockReference />
        </Suspense>
      )}
    </Router>
  );
}
