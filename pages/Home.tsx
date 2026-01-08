
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MOCK_POOLS } from '../constants';
import { PoolStatus } from '../types';

const Home: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-20 bg-background-dark/95 backdrop-blur-md border-b border-border-dark/30">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div 
                className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10 ring-2 ring-primary/20"
                style={{ backgroundImage: 'url("https://picsum.photos/100/100")' }}
              ></div>
              <div className="absolute bottom-0 right-0 size-3 bg-green-500 border-2 border-background-dark rounded-full"></div>
            </div>
            <div>
              <p className="text-xs text-gray-400 font-medium">Xin chào,</p>
              <h2 className="text-base font-bold leading-tight">Minh Huy</h2>
            </div>
          </div>
          <button 
            onClick={() => navigate('/notifications')}
            className="relative flex items-center justify-center rounded-full size-10 hover:bg-surface-dark transition-colors"
          >
            <span className="material-symbols-outlined text-gray-300">notifications</span>
            <span className="absolute top-2 right-2 size-2.5 bg-red-500 rounded-full border-2 border-background-dark"></span>
          </button>
        </div>
      </header>

      {/* Financial Summary */}
      <section className="px-4 py-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest">Tổng quan tài chính</h3>
          <button className="text-primary text-xs font-semibold flex items-center gap-1">
            <span className="material-symbols-outlined text-[16px]">visibility</span>
            Ẩn số dư
          </button>
        </div>
        <div className="flex overflow-x-auto gap-3 pb-2 hide-scrollbar snap-x">
          <div className="snap-center min-w-[160px] flex-1 flex flex-col gap-3 rounded-2xl bg-gradient-to-br from-surface-dark to-[#1e253a] border border-border-dark p-4 shadow-lg">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-blue-500/10 text-blue-500">
                <span className="material-symbols-outlined text-[20px]">account_balance_wallet</span>
              </div>
              <p className="text-gray-400 text-xs font-medium">Vốn đã đóng</p>
            </div>
            <p className="text-2xl font-bold tracking-tight">200tr</p>
          </div>
          <div className="snap-center min-w-[160px] flex-1 flex flex-col gap-3 rounded-2xl bg-gradient-to-br from-surface-dark to-[#1e253a] border border-border-dark p-4 shadow-lg">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-green-500/10 text-green-500">
                <span className="material-symbols-outlined text-[20px]">savings</span>
              </div>
              <p className="text-gray-400 text-xs font-medium">Đã hốt</p>
            </div>
            <p className="text-2xl font-bold tracking-tight">50tr</p>
          </div>
          <div className="snap-center min-w-[160px] flex-1 flex flex-col gap-3 rounded-2xl bg-primary border border-primary/50 p-4 shadow-lg shadow-primary/20">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-white/20 text-white">
                <span className="material-symbols-outlined text-[20px]">account_balance</span>
              </div>
              <p className="text-blue-100 text-xs font-medium">Số dư</p>
            </div>
            <p className="text-2xl font-bold tracking-tight">150tr</p>
          </div>
        </div>
      </section>

      {/* Due Today */}
      <section className="mt-2">
        <div className="px-4 flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold">Cần đóng hôm nay</h2>
          <span className="bg-red-500/20 text-red-500 text-xs px-2 py-1 rounded-full font-bold">2 việc</span>
        </div>
        <div className="flex overflow-x-auto gap-4 px-4 pb-4 hide-scrollbar">
          <div className="snap-center min-w-[85vw] rounded-2xl bg-surface-dark border border-border-dark p-4 shadow-md relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1.5 h-full bg-red-500"></div>
            <div className="flex justify-between items-start mb-3">
              <div className="flex gap-3">
                <div className="bg-primary/20 p-2.5 rounded-xl text-primary flex items-center justify-center size-12">
                   <span className="material-symbols-outlined">payments</span>
                </div>
                <div>
                  <h3 className="font-bold text-base">Dây 2 Triệu (Ngày)</h3>
                  <p className="text-red-400 text-xs font-medium flex items-center gap-1 mt-0.5">
                    <span className="material-symbols-outlined text-[14px]">schedule</span>
                    Hạn: 18:00 hôm nay
                  </p>
                </div>
              </div>
              <p className="text-lg font-bold">2.000k</p>
            </div>
            <div className="flex gap-2 mt-4">
              <button 
                onClick={() => navigate('/transaction/add')}
                className="flex-1 bg-primary hover:bg-blue-600 text-white py-3 rounded-xl text-sm font-bold transition-all flex items-center justify-center gap-2 shadow-lg shadow-primary/30"
              >
                Đóng ngay
              </button>
              <button className="size-12 flex items-center justify-center rounded-xl bg-white/5 text-gray-400 hover:text-white transition-colors">
                <span className="material-symbols-outlined">more_horiz</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Pools List Preview */}
      <section className="px-4 mt-8 pb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold">Dây hụi của bạn</h2>
          <button 
            onClick={() => navigate('/pools')}
            className="text-primary text-sm font-bold"
          >
            Xem tất cả
          </button>
        </div>
        <div className="flex flex-col gap-4">
          {MOCK_POOLS.slice(0, 3).map((pool) => (
            <div 
              key={pool.id}
              onClick={() => navigate(`/pool/${pool.id}`)}
              className="rounded-2xl bg-surface-dark p-4 border border-border-dark shadow-sm active:scale-[0.98] transition-all cursor-pointer"
            >
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-3">
                  <div className={`p-2.5 rounded-xl ${pool.status === PoolStatus.OVERDUE ? 'bg-red-500/10 text-red-500' : 'bg-primary/10 text-primary'}`}>
                    <span className="material-symbols-outlined">group_work</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-base">{pool.name}</h4>
                    <div className="flex items-center gap-2 text-xs text-gray-400 mt-0.5">
                      {pool.isOwner && <span className="bg-secondary/20 text-secondary px-1.5 py-0.5 rounded text-[10px] font-bold uppercase">Chủ hụi</span>}
                      <span>•</span>
                      <span>{pool.totalParts} thành viên</span>
                    </div>
                  </div>
                </div>
                <span className={`text-[10px] px-2 py-1 rounded-full font-bold uppercase ${
                  pool.status === PoolStatus.ACTIVE ? 'bg-blue-500/20 text-blue-400' : 
                  pool.status === PoolStatus.OVERDUE ? 'bg-red-500/20 text-red-400' : 
                  'bg-gray-500/20 text-gray-400'
                }`}>
                  {pool.status}
                </span>
              </div>
              <div className="mt-4">
                <div className="flex justify-between text-xs text-gray-400 mb-1.5">
                  <span>Tiến độ: Kỳ {pool.currentCycle}/{pool.totalParts}</span>
                  <span className="text-white font-bold">{Math.round((pool.currentCycle/pool.totalParts)*100)}%</span>
                </div>
                <div className="w-full bg-gray-800 rounded-full h-1.5">
                  <div 
                    className={`h-1.5 rounded-full transition-all duration-500 ${pool.status === PoolStatus.OVERDUE ? 'bg-red-500' : 'bg-primary'}`} 
                    style={{ width: `${(pool.currentCycle/pool.totalParts)*100}%` }}
                  ></div>
                </div>
              </div>
              <div className="mt-4 pt-3 border-t border-white/5 flex justify-between items-center">
                <div>
                  <p className="text-gray-500 text-[10px] uppercase font-bold tracking-wider">Kỳ tới</p>
                  <p className="text-sm font-bold">{pool.nextDueDate}</p>
                </div>
                <div className="text-right">
                  <p className="text-gray-500 text-[10px] uppercase font-bold tracking-wider">Mệnh giá</p>
                  <p className="text-sm font-bold">{(pool.amountPerPart / 1000).toLocaleString()}k</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAB */}
      <button 
        onClick={() => navigate('/pool/create')}
        className="fixed bottom-24 right-6 z-30 size-14 rounded-full bg-primary text-white shadow-xl shadow-primary/30 flex items-center justify-center active:scale-90 transition-transform"
      >
        <span className="material-symbols-outlined text-3xl">add</span>
      </button>
    </div>
  );
};

export default Home;
