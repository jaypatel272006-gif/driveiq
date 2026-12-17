import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import { AppProvider } from './context/AppContext';
import { Navbar } from './components/layout/Navbar';
import { MobileNav } from './components/layout/MobileNav';
import { Footer } from './components/layout/Footer';
import { CommandMenu } from './components/layout/CommandMenu';
import { AIAdvisorDrawer } from './components/layout/AIAdvisorDrawer';
import { TestDriveModal } from './components/layout/TestDriveModal';
import { ToastContainer } from './components/ui/ToastContainer';
import { InitialLoader } from './components/ui/InitialLoader';
import { SkeletonCard } from './components/ui/SkeletonCard';
import { useRouteSEO } from './hooks/useRouteSEO';

// Route-based code splitting for fast initial load
const HomePage = lazy(() => import('./pages/HomePage').then(m => ({ default: m.HomePage })));
const FinderPage = lazy(() => import('./pages/FinderPage').then(m => ({ default: m.FinderPage })));
const CarsPage = lazy(() => import('./pages/CarsPage').then(m => ({ default: m.CarsPage })));
const CarDetailPage = lazy(() => import('./pages/CarDetailPage').then(m => ({ default: m.CarDetailPage })));
const ModelDetailPage = lazy(() => import('./pages/ModelDetailPage').then(m => ({ default: m.ModelDetailPage })));
const VariantDetailPage = lazy(() => import('./pages/VariantDetailPage').then(m => ({ default: m.VariantDetailPage })));
const ComparePage = lazy(() => import('./pages/ComparePage').then(m => ({ default: m.ComparePage })));
const VariantsPage = lazy(() => import('./pages/VariantsPage').then(m => ({ default: m.VariantsPage })));
const EVHubPage = lazy(() => import('./pages/EVHubPage').then(m => ({ default: m.EVHubPage })));
const UsedCarsPage = lazy(() => import('./pages/UsedCarsPage').then(m => ({ default: m.UsedCarsPage })));
const FinancePage = lazy(() => import('./pages/FinancePage').then(m => ({ default: m.FinancePage })));
const OwnershipPage = lazy(() => import('./pages/OwnershipPage').then(m => ({ default: m.OwnershipPage })));
const SafetyPage = lazy(() => import('./pages/SafetyPage').then(m => ({ default: m.SafetyPage })));
const ResalePage = lazy(() => import('./pages/ResalePage').then(m => ({ default: m.ResalePage })));
const GaragePage = lazy(() => import('./pages/GaragePage').then(m => ({ default: m.GaragePage })));
const AdminPage = lazy(() => import('./pages/AdminPage').then(m => ({ default: m.AdminPage })));
const AdminImagePage = lazy(() => import('./pages/AdminImagePage').then(m => ({ default: m.AdminImagePage })));
const DatabaseHealthPage = lazy(() => import('./pages/DatabaseHealthPage').then(m => ({ default: m.DatabaseHealthPage })));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage').then(m => ({ default: m.NotFoundPage })));

const RouteLoadingFallback: React.FC = () => (
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-6" aria-busy="true" aria-label="Loading page">
    <div className="h-8 w-64 rounded-lg bg-slate-900/70 animate-pulse" />
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <SkeletonCard />
      <SkeletonCard />
      <SkeletonCard />
    </div>
  </div>
);

const AppShell: React.FC = () => {
  useRouteSEO();

  return (
    <div className="driveiq-shell min-h-screen flex flex-col font-sans selection:bg-cyan-500 selection:text-slate-950">
      <Navbar />

      <main className="flex-1">
        <Suspense fallback={<RouteLoadingFallback />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/find-my-car" element={<FinderPage />} />
            <Route path="/cars" element={<CarsPage />} />
            <Route path="/cars/:id" element={<CarDetailPage />} />
            <Route path="/cars/:brandSlug/:modelSlug" element={<ModelDetailPage />} />
            <Route path="/cars/:brandSlug/:modelSlug/:variantSlug" element={<VariantDetailPage />} />
            <Route path="/compare" element={<ComparePage />} />
            <Route path="/variants" element={<VariantsPage />} />
            <Route path="/ev" element={<EVHubPage />} />
            <Route path="/used" element={<UsedCarsPage />} />
            <Route path="/finance" element={<FinancePage />} />
            <Route path="/ownership" element={<OwnershipPage />} />
            <Route path="/safety" element={<SafetyPage />} />
            <Route path="/resale" element={<ResalePage />} />
            <Route path="/garage" element={<GaragePage />} />
            <Route path="/admin" element={<AdminPage />} />
            <Route path="/admin/vehicle-images" element={<AdminImagePage />} />
            <Route path="/admin/database-health" element={<DatabaseHealthPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </main>

      <Footer />
      <MobileNav />

      {/* Persistent Global Modals & Drawers */}
      <CommandMenu />
      <AIAdvisorDrawer />
      <TestDriveModal />
      <ToastContainer />
    </div>
  );
};

export function App() {
  return (
    <AppProvider>
      <InitialLoader />
      <Router basename={import.meta.env.BASE_URL}>
        <AppShell />
      </Router>
    </AppProvider>
  );
}

export default App;
