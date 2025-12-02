import React, { useState } from 'react';
import Sidebar from './Sidebar';
import Header from './Header';
import DashboardContent from './DashboardContent';
import DishesPage from './pages/DishesPage';
import RecipesPage from './pages/RecipesPage';
import TablesPage from './pages/TablesPage';
import CategoryPage from  './pages/CategoryPage';
import { useAuth } from '../../context/AuthContext';

const Dashboard: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState('dashboard');
  const { user } = useAuth();

  const renderContent = () => {
    switch (currentPage) {
      
      case 'dishes':
        return <DishesPage />;
      case 'recipes':
        return <RecipesPage />;
      case 'tables':
        return <TablesPage />;
      case 'categories':
        return <CategoryPage />;
      default:
        return <DashboardContent />;
    }
  };

  return (
    <div className="flex h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-orange-100">
      <Sidebar 
        isOpen={sidebarOpen} 
        onClose={() => setSidebarOpen(false)}
        currentPage={currentPage}
        onPageChange={setCurrentPage}
      />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header onMenuClick={() => setSidebarOpen(true)} />
        <main className="flex-1 overflow-auto p-4 lg:p-6">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

export default Dashboard;