import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import Toast from './components/Toast';

// Pages
import DashboardPage from './pages/DashboardPage';
import DatasetPage from './pages/DatasetPage';
import FeatureSelectionPage from './pages/FeatureSelectionPage';
import ModelTrainingPage from './pages/ModelTrainingPage';
import ModelEvaluationPage from './pages/ModelEvaluationPage';
import PredictionPage from './pages/PredictionPage';
import AboutPage from './pages/AboutPage';

function MainContent() {
  const { activeTab, toast, showToast } = useApp();

  const renderActivePage = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardPage />;
      case 'dataset':
        return <DatasetPage />;
      case 'features':
        return <FeatureSelectionPage />;
      case 'training':
        return <ModelTrainingPage />;
      case 'evaluation':
        return <ModelEvaluationPage />;
      case 'predict':
        return <PredictionPage />;
      case 'about':
        return <AboutPage />;
      default:
        return <DashboardPage />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F7FF] flex">
      {/* Collapsible Left Navigation Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Navbar */}
        <Navbar />

        {/* Dynamic Page Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {renderActivePage()}
        </main>
      </div>

      {/* Global Toast Notification */}
      <Toast toast={toast} onClose={() => showToast('', 'info')} />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <MainContent />
    </AppProvider>
  );
}
