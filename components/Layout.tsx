
import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { label: 'Trang chủ', icon: 'home', path: '/' },
    { label: 'Dây hụi', icon: 'groups', path: '/pools' },
    { label: 'Thông báo', icon: 'notifications', path: '/notifications', badge: 2 },
    { label: 'Cá nhân', icon: 'person', path: '/settings' },
  ];

  return (
    <div className="flex flex-col min-h-screen max-w-md mx-auto bg-background-dark border-x border-border-dark/30 shadow-2xl relative overflow-x-hidden">
      <main className="flex-1 pb-20">
        {children}
      </main>

      <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-[#0c101a]/95 backdrop-blur-md border-t border-border-dark pb-safe z-50">
        <div className="flex items-center justify-around h-16">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path || (item.path === '/pools' && location.pathname.startsWith('/pool/'));
            return (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className={`flex flex-col items-center justify-center gap-1 w-full transition-colors relative ${
                  isActive ? 'text-primary' : 'text-gray-500 hover:text-gray-300'
                }`}
              >
                <span className={`material-symbols-outlined text-[24px] ${isActive ? 'filled' : ''}`}>
                  {item.icon}
                </span>
                <span className="text-[10px] font-medium">{item.label}</span>
                {item.badge && item.badge > 0 && (
                  <span className="absolute top-0 right-1/3 flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
};

export default Layout;
