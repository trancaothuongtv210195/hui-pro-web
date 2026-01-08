
import React from 'react';

const Settings: React.FC = () => {
  return (
    <div className="flex flex-col h-full">
      <header className="sticky top-0 z-10 flex items-center justify-between bg-background-dark/95 backdrop-blur-md p-4 border-b border-border-dark/30">
        <button className="size-10 flex items-center justify-center rounded-full hover:bg-white/5 transition-colors">
          <span className="material-symbols-outlined">arrow_back_ios_new</span>
        </button>
        <h2 className="text-lg font-bold">Cài đặt</h2>
        <div className="size-10" />
      </header>

      <main className="flex-1 p-4 pb-12 flex flex-col gap-8">
        {/* Profile */}
        <section className="flex flex-col items-center pt-4">
          <div className="relative mb-4 group cursor-pointer">
            <div 
              className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-24 ring-4 ring-border-dark shadow-xl"
              style={{ backgroundImage: 'url("https://picsum.photos/200/200")' }}
            ></div>
            <div className="absolute bottom-0 right-0 bg-primary text-white rounded-full p-1.5 ring-4 ring-background-dark shadow-lg">
              <span className="material-symbols-outlined text-sm filled">edit</span>
            </div>
          </div>
          <div className="text-center mb-6">
            <div className="flex items-center justify-center gap-2 mb-1">
              <h1 className="text-2xl font-bold">Nguyễn Văn A</h1>
              <span className="material-symbols-outlined text-primary text-xl filled">verified</span>
            </div>
            <p className="text-gray-500 text-sm font-bold uppercase tracking-widest">Chủ hụi uy tín • Từ 2023</p>
          </div>
          <button className="w-full bg-primary py-3.5 rounded-2xl text-sm font-bold flex items-center justify-center gap-2 shadow-lg shadow-primary/20 active:scale-95 transition-all">
            <span className="material-symbols-outlined text-xl">badge</span>
            Chỉnh sửa hồ sơ
          </button>
        </section>

        {/* Menu Groups */}
        {[
          {
            title: 'Tài khoản',
            items: [
              { icon: 'person', label: 'Thông tin cá nhân', color: 'text-blue-400', bg: 'bg-blue-400/10' },
              { icon: 'lock', label: 'Đổi mật khẩu', color: 'text-indigo-400', bg: 'bg-indigo-400/10' },
              { icon: 'fingerprint', label: 'Đăng nhập sinh trắc học', color: 'text-teal-400', bg: 'bg-teal-400/10', toggle: true },
            ]
          },
          {
            title: 'Ứng dụng',
            items: [
              { icon: 'notifications', label: 'Thông báo', color: 'text-orange-400', bg: 'bg-orange-400/10', toggle: true },
              { icon: 'language', label: 'Ngôn ngữ', color: 'text-pink-400', bg: 'bg-pink-400/10', value: 'Tiếng Việt' },
            ]
          },
          {
            title: 'Hỗ trợ',
            items: [
              { icon: 'description', label: 'Điều khoản sử dụng', color: 'text-gray-400', bg: 'bg-gray-400/10' },
              { icon: 'support_agent', label: 'Liên hệ hỗ trợ', color: 'text-emerald-400', bg: 'bg-emerald-400/10' },
            ]
          }
        ].map((group) => (
          <section key={group.title}>
            <h3 className="text-gray-500 text-[10px] font-bold uppercase tracking-widest mb-3 px-2">{group.title}</h3>
            <div className="bg-surface-dark rounded-2xl overflow-hidden border border-border-dark/50">
              {group.items.map((item, idx) => (
                <div 
                  key={idx}
                  className="flex items-center gap-4 p-4 active:bg-white/5 transition-colors cursor-pointer border-b border-white/5 last:border-0"
                >
                  <div className={`size-10 rounded-xl ${item.bg} ${item.color} flex items-center justify-center shrink-0`}>
                    <span className="material-symbols-outlined text-xl">{item.icon}</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-base font-bold">{item.label}</p>
                  </div>
                  {item.toggle ? (
                    <div className="relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full bg-primary border-2 border-transparent transition-colors">
                      <span className="translate-x-5 inline-block h-5 w-5 transform rounded-full bg-white shadow transition" />
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      {item.value && <span className="text-xs text-gray-500 font-bold">{item.value}</span>}
                      <span className="material-symbols-outlined text-gray-600">chevron_right</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        ))}

        <button className="w-full bg-red-500/10 text-red-500 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-red-500/20 transition-all">
          <span className="material-symbols-outlined">logout</span>
          Đăng xuất
        </button>
        <p className="text-center text-[10px] text-gray-600 font-bold uppercase tracking-widest">Phiên bản 2.5.0 • Build 312</p>
      </main>
    </div>
  );
};

export default Settings;
