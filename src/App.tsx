import React, { Suspense, lazy, useEffect, Component, ErrorInfo, ReactNode } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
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
import { RefreshCw, AlertTriangle } from 'lucide-react';

// Auto-recover when a lazy chunk fails after a new deployment replaces asset hashes
function lazyWithRetry<T extends React.ComponentType<any>>(
  factory: () => Promise<{ default: T }>
) {
  return lazy(async () => {
    const reloadKey = 'driveiq_chunk_reload_attempted';
    try {
      const mod = await factory();
      try {
        sessionStorage.removeItem(reloadKey);
      } catch {
        // ignore storage errors
      }
      return mod;
    } catch (err) {
      const alreadyRetried = (() => {
        try {
          return sessionStorage.getItem(reloadKey) === '1';
        } catch {
          return true;
        }
      })();
      if (!alreadyRetried && typeof window !== 'undefined') {
        try {
          sessionStorage.setItem(reloadKey, '1');
        } catch {
          // ignore
        }
        window.location.reload();
        // Keep Suspense visible while page reloads
        return new Promise<{ default: T }>(() => {});
      }
      throw err;
    }
  });
}

class RouteErrorBoundary extends Component<
  { children: ReactNode },
  { hasError: boolean; errorMsg: string }
> {
  constructor(props: { children: ReactNode }) {
    super(props);
    this.state = { hasError: false, errorMsg: '' };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, errorMsg: error.message || 'Unable to load this page.' };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('[DriveIQ RouteErrorBoundary]', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="driveiq-page min-h-[60vh] items-center justify-center text-center">
          <div className="card-level-3 p-6 max-w-md w-full space-y-4">
            <div className="w-12 h-12 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-400 flex items-center justify-center mx-auto">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <h1 className="type-card text-white">Page couldn’t load</h1>
            <p className="type-body text-slate-400">
              A newer version of DriveIQ may have just been deployed. Reload to continue seamlessly.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="btn-driveiq btn-driveiq-primary w-full"
            >
              <RefreshCw className="w-4 h-4" /> Reload Page
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
};

// Route-based code splitting with automatic stale-chunk reload recovery
const HomePage = lazyWithRetry(() => import('./pages/HomePage').then(m => ({ default: m.HomePage })));
const FinderPage = lazyWithRetry(() => import('./pages/FinderPage').then(m => ({ default: m.FinderPage })));
const CarsPage = lazyWithRetry(() => import('./pages/CarsPage').then(m => ({ default: m.CarsPage })));
const CarDetailPage = lazyWithRetry(() => import('./pages/CarDetailPage').then(m => ({ default: m.CarDetailPage })));
const ModelDetailPage = lazyWithRetry(() => import('./pages/ModelDetailPage').then(m => ({ default: m.ModelDetailPage })));
const VariantDetailPage = lazyWithRetry(() => import('./pages/VariantDetailPage').then(m => ({ default: m.VariantDetailPage })));
const ComparePage = lazyWithRetry(() => import('./pages/ComparePage').then(m => ({ default: m.ComparePage })));
const RecentlyLaunchedPage = lazyWithRetry(() => import('./pages/RecentlyLaunchedPage').then(m => ({ default: m.RecentlyLaunchedPage })));
const ManufacturersPage = lazyWithRetry(() => import('./pages/ManufacturersPage').then(m => ({ default: m.ManufacturersPage })));
const ManufacturerDetailPage = lazyWithRetry(() => import('./pages/ManufacturerDetailPage').then(m => ({ default: m.ManufacturerDetailPage })));
const VariantsPage = lazyWithRetry(() => import('./pages/VariantsPage').then(m => ({ default: m.VariantsPage })));
const EVHubPage = lazyWithRetry(() => import('./pages/EVHubPage').then(m => ({ default: m.EVHubPage })));
const UsedCarsPage = lazyWithRetry(() => import('./pages/UsedCarsPage').then(m => ({ default: m.UsedCarsPage })));
const FinancePage = lazyWithRetry(() => import('./pages/FinancePage').then(m => ({ default: m.FinancePage })));
const OwnershipPage = lazyWithRetry(() => import('./pages/OwnershipPage').then(m => ({ default: m.OwnershipPage })));
const SafetyPage = lazyWithRetry(() => import('./pages/SafetyPage').then(m => ({ default: m.SafetyPage })));
const ResalePage = lazyWithRetry(() => import('./pages/ResalePage').then(m => ({ default: m.ResalePage })));
const GaragePage = lazyWithRetry(() => import('./pages/GaragePage').then(m => ({ default: m.GaragePage })));
const AdminPage = lazyWithRetry(() => import('./pages/AdminPage').then(m => ({ default: m.AdminPage })));
const AdminImagePage = lazyWithRetry(() => import('./pages/AdminImagePage').then(m => ({ default: m.AdminImagePage })));
const DatabaseHealthPage = lazyWithRetry(() => import('./pages/DatabaseHealthPage').then(m => ({ default: m.DatabaseHealthPage })));
const NotFoundPage = lazyWithRetry(() => import('./pages/NotFoundPage').then(m => ({ default: m.NotFoundPage })));

const RouteLoadingFallback: React.FC = () => (
  <div className="driveiq-page" aria-busy="true" aria-label="Loading page">
    <div className="h-9 w-64 rounded-xl bg-[#111B2B] animate-pulse" />
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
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
      <ScrollToTop />
      <Navbar />

      <main className="flex-1">
        <RouteErrorBoundary>
          <Suspense fallback={<RouteLoadingFallback />}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/find-my-car" element={<FinderPage />} />
              <Route path="/cars" element={<CarsPage />} />
              <Route path="/launches" element={<RecentlyLaunchedPage />} />
              <Route path="/manufacturers" element={<ManufacturersPage />} />
              <Route path="/manufacturers/:brandSlug" element={<ManufacturerDetailPage />} />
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
        </RouteErrorBoundary>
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
