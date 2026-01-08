
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MOCK_POOLS } from '../constants';
import { PoolStatus } from '../types';

const PoolList: React.FC = () => {
  const navigate = useNavigate();
  const [filter, setFilter] = useState<PoolStatus | 'All'>('All');
  const [search, setSearch] = useState('');

  const filteredPools = MOCK_POOLS.filter(pool => {
    const matchesFilter = filter === 'All' || pool.status === filter;
    const matchesSearch = pool.name.toLowerCase().includes(search.toLowerCase()) || 
                          pool.amountPerPart.toString().includes(search);
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="flex flex-col h-full">
      <header className="sticky top-0 z-30 bg-background-dark/95 backdrop-blur-md px-4 pt-4 pb-2">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-bold">Danh sách dây hụi</h1>
          <button 
            onClick={() => navigate('/pool/create')}
            className="size-10 rounded-full bg-surface-dark text-white flex items-center justify-center hover:bg-gray-800 transition-colors"
          >
            <span className="material-symbols-outlined">add</span>
          </button>
        </div>

        {/* Search */}
        <div className="relative mb-4">
          <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">search</span>
          <input 
            type="text"
            placeholder="Tìm tên dây hụi, số tiền..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full h-12 pl-12 pr-4 bg-surface-dark border-none rounded-2xl text-sm focus:ring-2 focus:ring-primary transition-all"
          />
        </div>

        {/* Filter Chips */}
        <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-2">
          {['All', PoolStatus.ACTIVE, PoolStatus.FINISHED, PoolStatus.OVERDUE].map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status as any)}
              className={`h-9 px-4 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                filter === status 
                  ? 'bg-primary text-white shadow-lg shadow-primary/20' 
                  : 'bg-surface-dark text-gray-400'
              }`}
            >
              {status === 'All' ? 'Tất cả' : status}
            </button>
          ))}
        </div>
      </header>

      <div className="px-4 py-4 flex flex-col gap-4">
        {filteredPools.map((pool) => (
          <div 
            key={pool.id}
            onClick={() => navigate(`/pool/${pool.id}`)}
            className="rounded-2xl bg-surface-dark p-4 border border-border-dark shadow-sm active:scale-[0.98] transition-all cursor-pointer"
          >
            <div className="flex justify-between items-start mb-3">
              <div className="flex items-center gap-3">
                <div className={`p-2.5 rounded-xl ${
                  pool.status === PoolStatus.OVERDUE ? 'bg-red-500/10 text-red-500' : 
                  pool.status === PoolStatus.FINISHED ? 'bg-gray-500/10 text-gray-500' :
                  'bg-primary/10 text-primary'
                }`}>
                  <span className="material-symbols-outlined">
                    {pool.status === PoolStatus.FINISHED ? 'check_circle' : 
                     pool.status === PoolStatus.OVERDUE ? 'warning' : 'payments'}
                  </span>
                </div>
                <div>
                  <h3 className="text-base font-bold leading-tight">{pool.name}</h3>
                  <div className="flex items-center gap-1 mt-0.5">
                    <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                      pool.status === PoolStatus.ACTIVE ? 'bg-green-500/10 text-green-400' : 
                      pool.status === PoolStatus.OVERDUE ? 'bg-red-500/10 text-red-400' : 
                      'bg-gray-500/10 text-gray-400'
                    }`}>
                      {pool.status}
                    </span>
                    <span className="text-gray-500 text-[10px]">• Kỳ {pool.currentCycle}/{pool.totalParts}</span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <p className={`font-bold text-base ${pool.status === PoolStatus.OVERDUE ? 'text-red-500' : 'text-primary'}`}>
                  {pool.amountPerPart.toLocaleString()} ₫
                </p>
                <p className="text-gray-500 text-[10px] font-bold uppercase tracking-wider">Mỗi kỳ</p>
              </div>
            </div>
            
            <div className="flex flex-col gap-2">
              <div className="flex justify-between text-[10px] font-bold text-gray-500 uppercase tracking-widest">
                <span>Tiến độ</span>
                <span>{Math.round((pool.currentCycle/pool.totalParts)*100)}%</span>
              </div>
              <div className="w-full h-1.5 bg-gray-800 rounded-full overflow-hidden">
                <div 
                  className={`h-full transition-all duration-700 ${pool.status === PoolStatus.OVERDUE ? 'bg-red-500' : pool.status === PoolStatus.FINISHED ? 'bg-secondary' : 'bg-primary'}`}
                  style={{ width: `${(pool.currentCycle/pool.totalParts)*100}%` }}
                />
              </div>
              <div className={`flex items-center gap-1.5 mt-1 text-xs font-medium ${pool.status === PoolStatus.OVERDUE ? 'text-red-500' : 'text-gray-400'}`}>
                <span className="material-symbols-outlined text-sm">
                  {pool.status === PoolStatus.OVERDUE ? 'error' : 'calendar_today'}
                </span>
                <span>
                  {pool.status === PoolStatus.OVERDUE ? 'Quá hạn đóng: ' : pool.status === PoolStatus.FINISHED ? 'Đã kết thúc: ' : 'Hạn đóng: '}
                  <span className={pool.status === PoolStatus.OVERDUE ? 'font-bold' : 'text-gray-200'}>{pool.nextDueDate}</span>
                </span>
              </div>
            </div>
          </div>
        ))}

        {filteredPools.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-center text-gray-500">
            <span className="material-symbols-outlined text-6xl mb-4 opacity-20">search_off</span>
            <p className="text-sm">Không tìm thấy dây hụi nào phù hợp</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default PoolList;
