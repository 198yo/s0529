import React from 'react';
import { DashboardProvider, useDashboard } from './context/DashboardContext';
import { Sidebar } from './components/Sidebar';
import { Navbar } from './components/Navbar';
import { ToastContainer } from './components/Toast';
import { Overview } from './pages/Overview';
import { Orders } from './pages/Orders';
import { Shipments } from './pages/Shipments';
import { Analytics } from './pages/Analytics';
import './App.css';

function DashboardContent() {
  const { currentTab } = useDashboard();

  // 根據選單項目切換中央主面板
  const renderActivePage = () => {
    switch (currentTab) {
      case 'overview':
        return <Overview />;
      case 'orders':
        return <Orders />;
      case 'shipments':
        return <Shipments />;
      case 'analytics':
        return <Analytics />;
      default:
        return <Overview />;
    }
  };

  return (
    <div className="app-container">
      {/* 1. 左側經典 Sidebar */}
      <Sidebar />

      {/* 2. 右側主內容區 */}
      <div className="main-layout">
        {/* 2.1 上方 Navbar */}
        <Navbar />

        {/* 2.2 中央切換子頁面區 */}
        <main className="content-area">
          {renderActivePage()}
        </main>
      </div>

      {/* 3. 全域 Toast 操作反饋中心 */}
      <ToastContainer />
    </div>
  );
}

function App() {
  return (
    <DashboardProvider>
      <DashboardContent />
    </DashboardProvider>
  );
}

export default App;
