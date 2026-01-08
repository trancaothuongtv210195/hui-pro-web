
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Frequency } from '../types';

const CreatePool: React.FC = () => {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [amount, setAmount] = useState('5000000');
  const [freq, setFreq] = useState<Frequency>(Frequency.MONTHLY);
  const [parts, setParts] = useState(12);

  return (
    <div className="flex flex-col min-h-screen bg-background-dark">
      <header className="sticky top-0 z-30 bg-background-dark/95 backdrop-blur-md p-4 border-b border-border-dark/30 flex items-center">
        <button 
          onClick={() => navigate(-1)}
          className="size-10 flex items-center justify-center rounded-full hover:bg-white/5 transition-colors"
        >
          <span className="material-symbols-outlined">close</span>
        </button>
        <h1 className="flex-1 text-center pr-10 text-lg font-bold">Tạo Hụi Mới</h1>
      </header>

      <main className="flex-1 p-4 pb-40 flex flex-col gap-8">
        <section>
          <h3 className="text-lg font-bold mb-4">Thông tin chung</h3>
          <div className="flex flex-col gap-5">
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-2">Tên dây hụi</label>
              <input 
                type="text"
                placeholder="Ví dụ: Hụi 5 triệu - Chị Lan"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full h-12 bg-surface-dark border-border-dark rounded-xl px-4 focus:ring-2 focus:ring-primary transition-all text-sm"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-2">Số tiền đóng mỗi phần</label>
              <div className="relative">
                <input 
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full h-12 bg-surface-dark border-border-dark rounded-xl pl-4 pr-12 focus:ring-2 focus:ring-primary transition-all text-sm font-bold"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[10px] font-bold text-gray-500 uppercase">VNĐ</span>
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-2">Kỳ hạn đóng</label>
              <div className="flex bg-surface-dark p-1 rounded-xl border border-border-dark">
                {[Frequency.DAILY, Frequency.WEEKLY, Frequency.TEN_DAYS, Frequency.MONTHLY].map((f) => (
                  <button
                    key={f}
                    onClick={() => setFreq(f)}
                    className={`flex-1 py-2 rounded-lg text-[10px] font-bold uppercase transition-all ${
                      freq === f ? 'bg-primary text-white shadow-md' : 'text-gray-500'
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-1">
                <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-2">Ngày mở hụi</label>
                <input type="date" className="w-full h-12 bg-surface-dark border-border-dark rounded-xl px-4 text-sm" defaultValue="2023-10-25" />
              </div>
              <div className="w-24">
                <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-2">Số phần</label>
                <input 
                  type="number"
                  value={parts}
                  onChange={(e) => setParts(Number(e.target.value))}
                  className="w-full h-12 bg-surface-dark border-border-dark rounded-xl text-center text-sm font-bold"
                />
              </div>
            </div>
          </div>
        </section>

        <section>
          <div className="flex items-center justify-between mb-4">
             <h3 className="text-lg font-bold">Thành viên</h3>
             <button className="text-primary text-xs font-bold flex items-center gap-1">
               <span className="material-symbols-outlined text-sm">person_add</span>
               Thêm từ danh bạ
             </button>
          </div>
          
          <div className="flex flex-col gap-3">
            {/* Mocked Member Selection */}
            <div className="flex items-center justify-between p-3 rounded-xl border border-border-dark bg-surface-dark/50">
               <div className="flex items-center gap-3">
                 <div className="size-10 rounded-full bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center text-xs font-bold">N</div>
                 <div>
                   <p className="text-xs font-bold">Nguyễn Thị Ngân</p>
                   <p className="text-[10px] text-gray-500">0912 *** 789</p>
                 </div>
               </div>
               <button className="text-gray-600"><span className="material-symbols-outlined">remove_circle</span></button>
            </div>
            
            <button className="w-full py-3 rounded-xl border border-dashed border-border-dark text-[10px] font-bold uppercase text-gray-500 hover:text-gray-300 transition-colors flex items-center justify-center gap-2">
              <span className="material-symbols-outlined">add</span>
              Nhập thông tin thành viên
            </button>
          </div>
        </section>

        <section>
           <div className="bg-primary/10 rounded-2xl p-4 border border-primary/20 flex gap-3">
             <span className="material-symbols-outlined text-primary">info</span>
             <p className="text-xs text-gray-300 leading-relaxed">
               Tổng giá trị dây hụi dự kiến là <span className="font-bold text-white">{(parts * Number(amount)).toLocaleString()} VNĐ</span> nếu đủ {parts} phần.
             </p>
           </div>
        </section>
      </main>

      <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-background-dark/95 backdrop-blur-md border-t border-border-dark p-4 pb-safe z-50">
        <div className="flex justify-between items-center mb-4 px-1">
          <span className="text-gray-500 text-xs font-bold">Tổng số phần đã thêm</span>
          <span className="text-white font-bold text-lg">1 <span className="text-gray-600 font-normal text-sm">/ {parts}</span></span>
        </div>
        <button 
          onClick={() => navigate('/pools')}
          className="w-full h-14 bg-primary hover:bg-blue-600 text-white font-bold rounded-2xl shadow-xl shadow-primary/30 flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
        >
          Hoàn tất & Tạo Hụi
          <span className="material-symbols-outlined">check_circle</span>
        </button>
      </div>
    </div>
  );
};

export default CreatePool;
