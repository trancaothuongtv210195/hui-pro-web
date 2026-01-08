
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const AddTransaction: React.FC = () => {
  const navigate = useNavigate();
  const [type, setType] = useState<'CONTRIBUTION' | 'PAYOUT'>('CONTRIBUTION');
  const [amount, setAmount] = useState('5000000');

  return (
    <div className="flex flex-col min-h-screen bg-background-dark">
      <header className="sticky top-0 z-30 bg-background-dark/95 backdrop-blur-md p-4 border-b border-border-dark/30 flex items-center">
        <button 
          onClick={() => navigate(-1)}
          className="size-10 flex items-center justify-center rounded-full hover:bg-white/5 transition-colors"
        >
          <span className="material-symbols-outlined">close</span>
        </button>
        <h1 className="flex-1 text-center pr-10 text-lg font-bold">Thêm Giao dịch</h1>
      </header>

      <main className="flex-1 p-4 pb-32 flex flex-col gap-8 pt-6">
        {/* Toggle Type */}
        <div className="flex bg-surface-dark p-1 rounded-2xl border border-border-dark">
          <button
            onClick={() => setType('CONTRIBUTION')}
            className={`flex-1 py-3 rounded-xl text-sm font-bold transition-all ${
              type === 'CONTRIBUTION' ? 'bg-primary text-white shadow-lg' : 'text-gray-500'
            }`}
          >
            Đóng tiền
          </button>
          <button
            onClick={() => setType('PAYOUT')}
            className={`flex-1 py-3 rounded-xl text-sm font-bold transition-all ${
              type === 'PAYOUT' ? 'bg-primary text-white shadow-lg' : 'text-gray-500'
            }`}
          >
            Nhận tiền
          </button>
        </div>

        {/* Hero Amount */}
        <div className="flex flex-col items-center justify-center py-6">
          <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2">Số tiền giao dịch</p>
          <div className="flex items-center gap-2">
            <input 
              type="text" 
              value={Number(amount).toLocaleString()}
              onChange={(e) => setAmount(e.target.value.replace(/[^0-9]/g, ''))}
              className="bg-transparent border-none text-center text-5xl font-extrabold focus:ring-0 p-0 w-full"
              inputMode="numeric"
            />
            <span className="text-2xl font-bold text-gray-600">đ</span>
          </div>
        </div>

        {/* Selectors */}
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-4 bg-surface-dark p-4 rounded-2xl border border-border-dark cursor-pointer">
            <div className="size-12 rounded-full bg-primary/10 text-primary flex items-center justify-center">
              <span className="material-symbols-outlined">person</span>
            </div>
            <div className="flex-1">
              <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Thành viên</p>
              <p className="font-bold">Nguyễn Văn A</p>
            </div>
            <span className="material-symbols-outlined text-gray-600">chevron_right</span>
          </div>

          <div className="flex items-center gap-4 bg-surface-dark p-4 rounded-2xl border border-border-dark cursor-pointer">
            <div className="size-12 rounded-full bg-orange-500/10 text-orange-500 flex items-center justify-center">
              <span className="material-symbols-outlined">list_alt</span>
            </div>
            <div className="flex-1">
              <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Dây hụi</p>
              <p className="font-bold">Dây 2 Triệu - Tuần</p>
            </div>
            <span className="material-symbols-outlined text-gray-600">chevron_right</span>
          </div>

          <div className="flex items-center gap-4 bg-surface-dark p-4 rounded-2xl border border-border-dark cursor-pointer">
            <div className="size-12 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center">
              <span className="material-symbols-outlined">calendar_today</span>
            </div>
            <div className="flex-1">
              <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Ngày giao dịch</p>
              <p className="font-bold">Hôm nay, 24/10/2023</p>
            </div>
            <span className="material-symbols-outlined text-gray-600">edit_calendar</span>
          </div>
        </div>

        {/* Note */}
        <div className="flex flex-col bg-surface-dark p-4 rounded-2xl border border-border-dark">
          <div className="flex items-center gap-2 mb-2 text-gray-500">
             <span className="material-symbols-outlined text-sm">edit_note</span>
             <label className="text-[10px] font-bold uppercase tracking-widest">Ghi chú</label>
          </div>
          <textarea 
            placeholder="Nhập ghi chú (ví dụ: Chuyển khoản, đóng trễ...)"
            className="bg-transparent border-none p-0 focus:ring-0 text-sm resize-none h-20"
          ></textarea>
        </div>
      </main>

      <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto p-4 pb-safe bg-background-dark/95 backdrop-blur-md">
        <button 
          onClick={() => navigate('/')}
          className="w-full h-14 bg-primary hover:bg-blue-600 text-white font-bold rounded-2xl shadow-xl shadow-primary/30 flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
        >
          <span className="material-symbols-outlined">check_circle</span>
          Lưu Giao Dịch
        </button>
      </div>
    </div>
  );
};

export default AddTransaction;
