import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Provider } from 'react-redux';
import { store, RootState } from './store';
import { loginSuccess } from './store/slices/authSlice';
import { mockUser } from './utils/mockData';
import Header from './components/layout/Header';
import Sidebar from './components/layout/Sidebar';
import Dashboard from './pages/Dashboard';
import ChallengesPage from './pages/ChallengesPage';
import ChallengePage from './pages/ChallengePage';
import LeaderboardPage from './pages/LeaderboardPage';
import BattlesPage from './pages/BattlesPage';
import AchievementsPage from './pages/AchievementsPage';
import ConfettiAnimation from './components/common/ConfettiAnimation';

const AppContent: React.FC = () => {
  const dispatch = useDispatch();
  const { currentPage, theme, sidebarCollapsed } = useSelector((state: RootState) => state.ui);

  useEffect(() => {
    // Initialize app with mock data
    dispatch(loginSuccess(mockUser));
    
    // Apply theme to document
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [dispatch, theme]);

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'home':
      default:
        return <Dashboard />;
      case 'challenges':
        return <ChallengesPage />;
      case 'challenge':
        return <ChallengePage />;
      case 'leaderboard':
        return <LeaderboardPage />;
      case 'battles':
        return <BattlesPage />;
      case 'achievements':
        return <AchievementsPage />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
      <Header />
      <Sidebar />
      
      <main className={`pt-16 transition-all duration-300 ${
        sidebarCollapsed ? 'lg:pl-16' : 'lg:pl-64'
      }`}>
        <div className="p-6 max-w-7xl mx-auto">
          {renderCurrentPage()}
        </div>
      </main>

      <ConfettiAnimation />
    </div>
  );
};

function App() {
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  );
}

export default App;