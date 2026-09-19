import React, { useState, useEffect } from 'react';
import { useProcurement } from './context/ProcurementContext';
import { Navbar } from './components/layout/Navbar';
import { Sidebar } from './components/layout/Sidebar';
import { MobileBottomNav } from './components/layout/MobileBottomNav';

// Pages
import { LoginPage } from './pages/LoginPage';
import { DashboardPage } from './pages/DashboardPage';
import { MandiProfilePage } from './pages/MandiProfilePage';
import { TaMappingPage } from './pages/TaMappingPage';
import { TokenBookingPage } from './pages/TokenBookingPage';
import { QualityCheckPage } from './pages/QualityCheckPage';
import { UpdateWeighmentPage } from './pages/UpdateWeighmentPage';
import { PaymentDetailsPage } from './pages/PaymentDetailsPage';
import { ViewMandiBalancePage } from './pages/ViewMandiBalancePage';
import { DispatchToDepotPage } from './pages/DispatchToDepotPage';
import { TokenListPage } from './pages/TokenListPage';
import { 
  DepotCreateTokenPage,
  DepotInWeightPage,
  DepotRecordQualityPage,
  DepotStackingPage,
  DepotOutWeightPage,
  DepotExitGatepassPage,
  DepotDsrReportPage
} from './pages/DepotInwardPages';

import { AllIndiaProcurementPage } from './pages/AllIndiaProcurementPage';
import { LiveMandiPricesPage } from './pages/LiveMandiPricesPage';

// Innovation Pages
import { AiQualityGradingPage } from './pages/innovation/AiQualityGradingPage';
import { VoiceBookingPage } from './pages/innovation/VoiceBookingPage';
import { WeatherLogisticsPage } from './pages/innovation/WeatherLogisticsPage';
import { GovtAnalyticsPage } from './pages/innovation/GovtAnalyticsPage';
import { AgriAdvisorPage } from './pages/innovation/AgriAdvisorPage';
import { KrishiTransportPage } from './pages/KrishiTransportPage';

// Admin & Layout Components
import { Footer } from './components/layout/Footer';
import { AiChatbotWidget } from './components/common/AiChatbotWidget';
import { AdminAuthPage } from './pages/admin/AdminAuthPage';
import { AdminDashboardPage } from './pages/admin/AdminDashboardPage';

export const App: React.FC = () => {
  const { isAuthenticated } = useProcurement();
  const [currentRoute, setCurrentRoute] = useState<string>(() => {
    return window.location.hash.replace('#', '') || '/home';
  });
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash) {
        setCurrentRoute(hash);
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = (route: string) => {
    setCurrentRoute(route);
    window.location.hash = route;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Dedicated Admin Portal Routes (Independent of Mandi Operator Login)
  if (currentRoute === '/admin/login' || currentRoute === '/admin/setup') {
    return (
      <div className="min-h-screen nature-farm-bg flex flex-col font-sans antialiased text-gray-800">
        <main className="flex-1 p-4 sm:p-8 flex flex-col justify-center">
          <AdminAuthPage onNavigate={navigate} />
        </main>
        <Footer onNavigate={navigate} />
      </div>
    );
  }

  if (currentRoute === '/admin/dashboard' || currentRoute.startsWith('/admin')) {
    return (
      <div className="min-h-screen nature-farm-bg flex flex-col font-sans antialiased text-gray-800">
        <main className="flex-1 p-4 sm:p-8">
          <AdminDashboardPage onNavigate={navigate} />
        </main>
        <Footer onNavigate={navigate} />
      </div>
    );
  }

  if (!isAuthenticated || currentRoute === '/login') {
    return <LoginPage onLoginSuccess={() => navigate('/home')} onNavigate={navigate} />;
  }

  const renderCurrentPage = () => {
    switch (currentRoute) {
      case '/home':
        return <DashboardPage onNavigate={navigate} />;
      case '/mandiProcurement/tokenBooking':
        return <TokenBookingPage onNavigate={navigate} />;
      case '/mandiProcurement/qualityCheck':
        return <QualityCheckPage onNavigate={navigate} />;
      case '/mandiProcurement/updateWeighment':
        return <UpdateWeighmentPage onNavigate={navigate} />;
      case '/mandiProcurement/paymentDetails':
        return <PaymentDetailsPage onNavigate={navigate} />;
      case '/mandiProcurement/viewMandiBalance':
        return <ViewMandiBalancePage onNavigate={navigate} />;
      case '/mandiProcurement/dispatchToDepot':
        return <DispatchToDepotPage onNavigate={navigate} />;
      case '/mandiProcurement/createToken':
        return <DepotCreateTokenPage onNavigate={navigate} />;
      case '/mandiProcurement/inWeight':
        return <DepotInWeightPage onNavigate={navigate} />;
      case '/mandiProcurement/recordQuality':
        return <DepotRecordQualityPage onNavigate={navigate} />;
      case '/mandiProcurement/stacking':
        return <DepotStackingPage onNavigate={navigate} />;
      case '/mandiProcurement/outWeight':
        return <DepotOutWeightPage onNavigate={navigate} />;
      case '/mandiProcurement/gatePassExit':
        return <DepotExitGatepassPage onNavigate={navigate} />;
      case '/reports/depotDSRReport':
        return <DepotDsrReportPage onNavigate={navigate} />;
      case '/mandiProcurement/tokenList':
        return <TokenListPage onNavigate={navigate} />;
      case '/mandiProcurement/switchtomandiuser/284':
        return <MandiProfilePage onNavigate={navigate} />;
      case '/mandiProcurement/taToMandiMapping':
        return <TaMappingPage onNavigate={navigate} />;
      case '/allIndiaProcurement':
        return <AllIndiaProcurementPage onNavigate={navigate} />;
      case '/liveMandiPrices':
        return <LiveMandiPricesPage onNavigate={navigate} />;
      case '/innovation/qualityGrading':
        return <AiQualityGradingPage onNavigate={navigate} />;
      case '/innovation/voiceBooking':
        return <VoiceBookingPage onNavigate={navigate} />;
      case '/innovation/weatherLogistics':
        return <WeatherLogisticsPage />;
      case '/innovation/govtAnalytics':
        return <GovtAnalyticsPage />;
      case '/innovation/agriAdvisor':
        return <AgriAdvisorPage />;
      case '/transport':
      case '/krishiTransport':
        return <KrishiTransportPage onNavigate={navigate} />;
      default:
        return <DashboardPage onNavigate={navigate} />;
    }
  };

  return (
    <div className="min-h-screen nature-farm-bg flex flex-col font-sans antialiased text-gray-800">
      <Navbar 
        onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
        onNavigate={navigate} 
      />

      <div className="flex flex-1 pt-14">
        <Sidebar 
          currentRoute={currentRoute}
          isOpen={sidebarOpen}
          onNavigate={navigate}
          onClose={() => setSidebarOpen(false)}
        />

        <main 
          className={`flex-1 w-full max-w-full overflow-x-hidden p-3 sm:p-6 md:p-8 pb-20 md:pb-8 transition-all duration-200 ${
            sidebarOpen ? 'md:ml-64' : 'ml-0'
          }`}
        >
          {/* Breadcrumb strip */}
          <div className="mb-4 text-[11px] text-gray-500 font-medium flex items-center gap-1.5 no-print">
            <span className="hover:underline cursor-pointer" onClick={() => navigate('/home')}>Home</span>
            <span>/</span>
            <span className="text-[#0F623D] font-semibold">{currentRoute.replace('/', '').replace(/\//g, ' > ')}</span>
          </div>

          {renderCurrentPage()}
        </main>
      </div>

      <Footer onNavigate={navigate} />

      {/* Persistent Mobile Bottom Navigation Dock */}
      <MobileBottomNav 
        currentRoute={currentRoute}
        onNavigate={navigate}
        onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
        isSidebarOpen={sidebarOpen}
      />

      <AiChatbotWidget onNavigate={navigate} />
    </div>
  );
};
