
import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MOCK_POOLS } from '../constants';
import { PoolStatus } from '../types';

const PoolDetail: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'members' | 'history' | 'rules'>('members');
  
  const pool = MOCK_POOLS.find(p => p.id === id);

  if (!pool) return <div className="p-8 text-center">Không tìm thấy dây hụi</div>;

  return (
    <div className="flex flex-col h-full">
      <header className="sticky top-0 z-30 bg-background-dark/95 backdrop-blur-md border-b border-border-dark/30">
        <div className="flex items-center justify-between p-4">
          <button 
            onClick={() => navigate(-1)}
            className="size-10 flex items-center justify-center rounded-full hover:bg-white/5 transition-colors"
          >
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <div className="text-center flex-1">
            <h1 className="text-lg font-bold line-clamp-1">{pool.name}</h1>
            <span className="text-[10px] font-bold text-secondary bg-secondary/10 px-2 py-0.5 rounded-full uppercase">
              {pool.status}
            </span>
          </div>
          <button className="size-10 flex items-center justify-center rounded-full hover:bg-white/5 transition-colors">
            <span className="material-symbols-outlined">more_vert</span>
          </button>
        </div>
      </header>

      <main className="flex-1 pb-12">
        {/* Stats Cards */}
        <div className="flex gap-3 px-4 py-6 overflow-x-auto hide-scrollbar">
          <div className="shrink-0 w-40 flex flex-col gap-1 rounded-2xl p-5 bg-surface-dark border border-border-dark">
            <div className="flex items-center gap-2 mb-1">
              <span className="material-symbols-outlined text-primary text-lg">account_balance_wallet</span>
              <p className="text-gray-500 text-[10px] font-bold uppercase tracking-widest">Tổng vốn</p>
            </div>
            <p className="text-xl font-bold">{(pool.totalValue / 1000000).toFixed(1)}M đ</p>
            <p className="text-[10px] text-gray-500 font-bold">Mỗi kỳ {pool.amountPerPart.toLocaleString()}đ</p>
          </div>
          <div className="shrink-0 w-40 flex flex-col gap-1 rounded-2xl p-5 bg-surface-dark border border-border-dark">
            <div className="flex items-center gap-2 mb-1">
              <span className="material-symbols-outlined text-orange-500 text-lg">schedule</span>
              <p className="text-gray-500 text-[10px] font-bold uppercase tracking-widest">Kỳ hiện tại</p>
            </div>
            <p className="text-xl font-bold">{pool.currentCycle}/{pool.totalParts}</p>
            <p className="text-[10px] text-gray-500 font-bold">Đóng tiếp: {pool.nextDueDate}</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="px-4 mb-6">
          <div className="flex bg-surface-dark p-1 rounded-2xl border border-border-dark">
            {(['members', 'history', 'rules'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${
                  activeTab === tab ? 'bg-primary text-white shadow-lg' : 'text-gray-500'
                }`}
              >
                {tab === 'members' ? 'Thành viên' : tab === 'history' ? 'Lịch sử' : 'Quy tắc'}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <div className="px-4">
          {activeTab === 'members' && (
            <div className="flex flex-col gap-4">
               {/* Example Members */}
               <div className="flex flex-col bg-surface-dark rounded-2xl p-4 border border-border-dark">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="size-12 rounded-full border-2 border-primary" style={{backgroundImage: 'url("https://picsum.photos/50/50")', backgroundSize: 'cover'}}></div>
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="font-bold">Nguyễn Văn An</p>
                          <span className="bg-primary/20 text-primary text-[8px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wider">Chủ hụi</span>
                        </div>
                        <p className="text-xs text-gray-400">Đã hốt kỳ 1</p>
                      </div>
                    </div>
                    <span className="text-secondary font-bold text-xs flex items-center gap-1">
                      <span className="material-symbols-outlined text-sm filled">check_circle</span>
                      Đã đóng
                    </span>
                  </div>
                  <div className="h-px w-full bg-white/5 mb-3" />
                  <div className="flex justify-between text-[10px] font-bold text-gray-500 uppercase tracking-widest">
                    <span>Đã đóng: <span className="text-white">6.000.000đ</span></span>
                    <span>Thảo: <span className="text-white">100k</span></span>
                  </div>
               </div>

               <div className="flex flex-col bg-surface-dark rounded-2xl p-4 border border-l-4 border-l-orange-500 border-border-dark/50">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="size-12 rounded-full bg-gray-800 flex items-center justify-center text-lg font-bold">C</div>
                      <div>
                        <p className="font-bold">Lê Văn Cường</p>
                        <p className="text-xs text-gray-400">Chưa hốt</p>
                      </div>
                    </div>
                    <span className="text-orange-500 font-bold text-xs flex items-center gap-1">
                      <span className="material-symbols-outlined text-sm">schedule</span>
                      Chờ đóng
                    </span>
                  </div>
                  <div className="flex items-center justify-between bg-black/20 p-3 rounded-xl mb-4">
                    <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Cần đóng</span>
                    <span className="text-sm font-bold">{pool.amountPerPart.toLocaleString()}đ</span>
                  </div>
                  <div className="flex gap-2">
                    <button className="flex-1 bg-white/5 py-2.5 rounded-xl text-[10px] font-bold uppercase transition-colors">Nhắc đóng</button>
                    <button className="flex-1 bg-primary py-2.5 rounded-xl text-[10px] font-bold uppercase shadow-lg shadow-primary/20">Xác nhận</button>
                  </div>
               </div>
            </div>
          )}

          {activeTab === 'rules' && (
            <div className="flex flex-col gap-4">
               <div className="bg-surface-dark rounded-2xl p-5 border border-border-dark">
                  <div className="flex items-start gap-3 mb-6">
                    <span className="material-symbols-outlined text-primary">info</span>
                    <div>
                      <p className="font-bold text-sm mb-1">Tiền thảo (Hoa hồng)</p>
                      <p className="text-xs text-gray-400 leading-relaxed">Chủ hụi được hưởng 50% tiền lời của lần hốt đầu tiên từ các thành viên khác.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-red-500">gavel</span>
                    <div>
                      <p className="font-bold text-sm mb-1">Phạt đóng trễ</p>
                      <p className="text-xs text-gray-400 leading-relaxed">Phạt 100k/ngày cho mỗi phần nếu đóng trễ sau 12h trưa ngày đến hạn.</p>
                    </div>
                  </div>
               </div>
            </div>
          )}
        </div>
      </main>

      <button className="fixed bottom-24 right-6 size-14 rounded-full bg-primary text-white shadow-xl flex items-center justify-center active:scale-90 transition-transform">
        <span className="material-symbols-outlined text-3xl">person_add</span>
      </button>
    </div>
  );
};

export default PoolDetail;
