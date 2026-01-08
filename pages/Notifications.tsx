
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MOCK_NOTIFICATIONS } from '../constants';

const Notifications: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col h-full">
      <header className="sticky top-0 z-30 bg-background-dark/95 backdrop-blur-md p-4">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold">Thông báo</h1>
          <button className="text-primary text-sm font-bold">Đánh dấu đã đọc</button>
        </div>
        
        <div className="flex gap-3 overflow-x-auto hide-scrollbar">
          <button className="flex h-9 shrink-0 items-center justify-center gap-2 rounded-full bg-primary px-4 shadow-lg shadow-primary/20">
            <span className="material-symbols-outlined text-white text-sm filled">list</span>
            <span className="text-white text-xs font-bold">Tất cả</span>
          </button>
          <button className="flex h-9 shrink-0 items-center justify-center gap-2 rounded-full bg-surface-dark px-4 border border-border-dark">
            <span className="material-symbols-outlined text-gray-500 text-sm">alarm</span>
            <span className="text-gray-300 text-xs font-bold">Nhắc nhở</span>
          </button>
          <button className="flex h-9 shrink-0 items-center justify-center gap-2 rounded-full bg-surface-dark px-4 border border-border-dark">
            <span className="material-symbols-outlined text-gray-500 text-sm">account_balance_wallet</span>
            <span className="text-gray-300 text-xs font-bold">Giao dịch</span>
          </button>
        </div>
      </header>

      <main className="px-4 py-4 flex flex-col gap-6">
        <div>
          <h3 className="text-gray-500 text-[10px] font-bold uppercase tracking-widest mb-4">Hôm nay</h3>
          <div className="flex flex-col gap-3">
            {MOCK_NOTIFICATIONS.filter(n => n.time.includes('giờ')).map(notif => (
              <div key={notif.id} className="relative group">
                {!notif.isRead && <div className="absolute -right-1 -top-1 w-3 h-3 bg-red-500 rounded-full border-2 border-background-dark z-10" />}
                <div className="flex gap-4 p-4 bg-surface-dark rounded-2xl border border-border-dark/50">
                  <div className={`flex items-center justify-center rounded-full size-12 shrink-0 ${
                    notif.type === 'REMINDER' ? 'bg-red-500/10 text-red-500' :
                    notif.type === 'TRANSACTION' ? 'bg-green-500/10 text-green-500' :
                    'bg-blue-500/10 text-blue-500'
                  }`}>
                    <span className="material-symbols-outlined filled">{notif.type === 'REMINDER' ? 'alarm' : notif.type === 'TRANSACTION' ? 'check_circle' : 'info'}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start mb-1">
                      <p className="text-base font-bold truncate pr-2">{notif.title}</p>
                      <span className="text-[10px] text-gray-500 font-bold whitespace-nowrap">{notif.time}</span>
                    </div>
                    <p className="text-gray-400 text-sm leading-relaxed mb-3">{notif.content}</p>
                    <div className="flex items-center justify-between">
                      {notif.amount && <span className="text-lg font-bold">{notif.amount.toLocaleString()}đ</span>}
                      {notif.actionLabel && (
                        <button 
                          onClick={() => navigate('/transaction/add')}
                          className="bg-primary hover:bg-blue-600 text-white text-[10px] font-bold py-2 px-4 rounded-lg flex items-center gap-1 transition-all"
                        >
                          {notif.actionLabel}
                          <span className="material-symbols-outlined text-sm">arrow_forward</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-gray-500 text-[10px] font-bold uppercase tracking-widest mb-4">Trước đó</h3>
          <div className="flex flex-col gap-3">
             {MOCK_NOTIFICATIONS.filter(n => !n.time.includes('giờ')).map(notif => (
              <div key={notif.id} className="flex gap-4 p-4 bg-surface-dark/50 rounded-2xl border border-border-dark/30 opacity-80">
                <div className="flex items-center justify-center rounded-full size-12 shrink-0 bg-gray-500/10 text-gray-500">
                  <span className="material-symbols-outlined">{notif.type === 'SYSTEM' ? 'info' : 'history'}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start mb-1">
                    <p className="text-base font-bold text-gray-300">{notif.title}</p>
                    <span className="text-[10px] text-gray-600 font-bold">{notif.time}</span>
                  </div>
                  <p className="text-gray-500 text-sm">{notif.content}</p>
                </div>
              </div>
             ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Notifications;
