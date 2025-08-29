import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { 
  Home, 
  Code, 
  Trophy, 
  Users, 
  Sword, 
  BookOpen, 
  Settings,
  Map,
  Flame,
  Star
} from 'lucide-react';
import { RootState } from '../../store';
import { setCurrentPage } from '../../store/slices/uiSlice';

const Sidebar: React.FC = () => {
  const dispatch = useDispatch();
  const { sidebarCollapsed, currentPage } = useSelector((state: RootState) => state.ui);
  const { user } = useSelector((state: RootState) => state.auth);

  const menuItems = [
    { id: 'home', label: 'Dashboard', icon: Home },
    { id: 'challenges', label: 'Challenges', icon: Code },
    { id: 'roadmap', label: 'Learning Path', icon: Map },
    { id: 'battles', label: 'Code Battles', icon: Sword },
    { id: 'leaderboard', label: 'Leaderboard', icon: Trophy },
    { id: 'community', label: 'Community', icon: Users },
    { id: 'achievements', label: 'Achievements', icon: Star },
    { id: 'resources', label: 'Resources', icon: BookOpen },
  ];

  const handlePageChange = (pageId: string) => {
    dispatch(setCurrentPage(pageId));
  };

  return (
    <aside className={`fixed left-0 top-16 h-[calc(100vh-4rem)] bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-700 transition-all duration-300 z-40 ${
      sidebarCollapsed ? 'w-16' : 'w-64'
    }`}>
      <div className="flex flex-col h-full">
        {/* User Stats */}
        {!sidebarCollapsed && user && (
          <div className="p-4 border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center space-x-3 mb-3">
              <img
                src={user.avatar || 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=150'}
                alt={user.username}
                className="w-10 h-10 rounded-full object-cover"
              />
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-sm truncate">{user.username}</h3>
                <p className="text-xs text-gray-500 dark:text-gray-400 capitalize">{user.level}</p>
              </div>
            </div>
            
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600 dark:text-gray-400">Level Progress</span>
                <span className="font-semibold">{Math.floor(user.xp / 100) + 1}</span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-purple-500 to-blue-500 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${((user.xp % 100) / 100) * 100}%` }}
                />
              </div>
              
              <div className="flex items-center justify-between text-sm mt-2">
                <div className="flex items-center space-x-1">
                  <Flame className="w-4 h-4 text-orange-500" />
                  <span className="text-gray-600 dark:text-gray-400">Streak</span>
                </div>
                <span className="font-semibold text-orange-500">{user.streak} days</span>
              </div>
            </div>
          </div>
        )}

        {/* Navigation */}
        <nav className="flex-1 p-2 space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => handlePageChange(item.id)}
                className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg transition-all duration-200 ${
                  isActive
                    ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-md'
                    : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
                }`}
              >
                <Icon className="w-5 h-5 flex-shrink-0" />
                {!sidebarCollapsed && (
                  <span className="font-medium text-sm">{item.label}</span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Settings */}
        <div className="p-2 border-t border-gray-200 dark:border-gray-700">
          <button
            onClick={() => dispatch(setCurrentPage('settings'))}
            className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg transition-all duration-200 ${
              currentPage === 'settings'
                ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white'
                : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
            }`}
          >
            <Settings className="w-5 h-5 flex-shrink-0" />
            {!sidebarCollapsed && (
              <span className="font-medium text-sm">Settings</span>
            )}
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;