import React, { useState, useEffect, Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import EnquiryModal from './components/EnquiryModal';
import MobileInshortsShell from './components/MobileInshortsShell';
import useIsMobile from './hooks/useIsMobile';

const DevWordPressBlockReference = import.meta.env.DEV
  ? lazy(() => import('./components/WordPressBlockReference'))
  : null;

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import Quality from './pages/Quality';
import Contact from './pages/Contact';
import Services from './pages/Services';
import ServiceDetail from './pages/ServiceDetail';

const MOBILE_PAGED_ROUTES = new Set([
  '/',
  '/about',
  '/products',
  '/services',
  '/quality',
  '/contact'
]);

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

function AppShell({ onOpenEnquiry }) {
  const isMobile = useIsMobile();
  const location = useLocation();
  const showMobileInshorts = isMobile && MOBILE_PAGED_ROUTES.has(location.pathname);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#292D28] font-sans antialiased selection:bg-[#D49B28]/25 selection:text-[#183D32]">
      {/* Global Navigation */}
      <Navbar onOpenEnquiry={onOpenEnquiry} />

      {/* Dynamic Page Views */}
      <main className="flex-grow">
        {showMobileInshorts ? (
          <MobileInshortsShell onOpenEnquiry={onOpenEnquiry} />
        ) : (
          <Routes>
            <Route path="/" element={<Home onOpenEnquiry={onOpenEnquiry} />} />
            <Route path="/about" element={<About onOpenEnquiry={onOpenEnquiry} />} />
            <Route path="/products" element={<Products onOpenEnquiry={onOpenEnquiry} />} />
            <Route path="/products/:id" element={<ProductDetail onOpenEnquiry={onOpenEnquiry} />} />
            <Route path="/services" element={<Services onOpenEnquiry={onOpenEnquiry} />} />
            <Route path="/services/:id" element={<ServiceDetail onOpenEnquiry={onOpenEnquiry} />} />
            <Route path="/wholesale" element={<Navigate to="/services" replace />} />
            <Route path="/quality" element={<Quality onOpenEnquiry={onOpenEnquiry} />} />
            <Route path="/contact" element={<Contact onOpenEnquiry={onOpenEnquiry} />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        )}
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
