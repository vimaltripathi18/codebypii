import { BrowserRouter, Routes, Route, useLocation, Link } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { Suspense, lazy } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ScrollToTop from '@/components/ScrollToTop';

const Home = lazy(() => import('@/pages/Home'));
const Work = lazy(() => import('@/pages/Work'));
const ProjectDetail = lazy(() => import('@/pages/ProjectDetail'));
const Services = lazy(() => import('@/pages/Services'));
const About = lazy(() => import('@/pages/About'));
const Contact = lazy(() => import('@/pages/Contact'));
const PriceCalculator = lazy(() => import('@/pages/PriceCalculator'));
const Admin = lazy(() => import('@/pages/Admin'));
const AdminLayout = lazy(() => import('@/components/AdminLayout'));
const AdminDashboard = lazy(() => import('@/pages/AdminDashboard'));
const AdminEnquiries = lazy(() => import('@/pages/AdminEnquiries'));
const AdminProjects = lazy(() => import('@/pages/AdminProjects'));
const AdminContent = lazy(() => import('@/pages/AdminContent'));

function PageLoader() {
  return (
    <div className="min-h-screen flex items-center justify-center" style={{ background: '#101B17' }}>
      <div className="flex gap-1.5">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="w-2 h-2 rounded-full"
            style={{
              background: '#C5F36B',
              animation: `pulse 1.2s ease-in-out ${i * 0.2}s infinite`,
            }}
          />
        ))}
      </div>
    </div>
  );
}

function AppRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/work" element={<Work />} />
        <Route path="/work/:slug" element={<ProjectDetail />} />
        <Route path="/services" element={<Services />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/price-calculator" element={<PriceCalculator />} />
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="enquiries" element={<AdminEnquiries />} />
          <Route path="projects" element={<AdminProjects />} />
          <Route path="content" element={<AdminContent />} />
          <Route path="pricing" element={<Admin />} />
        </Route>
      </Routes>
    </AnimatePresence>
  );
}

function AppShell() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');

  return (
    <>
      <ScrollToTop />
      {!isAdminRoute && <Navbar />}
      <main>
        <Suspense fallback={<PageLoader />}>
          <AppRoutes />
        </Suspense>
      </main>
      {!isAdminRoute && <Footer />}
      {!isAdminRoute && (
        <Link
          to="/contact"
          className="md:hidden fixed z-40 left-4 right-4 bottom-[calc(12px+env(safe-area-inset-bottom))] h-14 rounded-full flex items-center justify-center font-semibold font-display"
          style={{ background: '#C5F36B', color: '#101B17', boxShadow: '0 12px 40px rgba(0,0,0,.32)' }}
        >
          Start a Project
        </Link>
      )}
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
