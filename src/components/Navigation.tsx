import { Link, useLocation } from 'react-router-dom';
import { Home, Dumbbell, History, Trophy, Book, UserCircle, Menu, X } from 'lucide-react';
import { useState } from 'react';

export function Navigation() {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  
  const navItems = [
    { path: '/', label: 'STATUS', icon: Home },
    { path: '/workout', label: 'INSTÂNCIA', icon: Dumbbell },
    { path: '/plans', label: 'PLANILHAS', icon: Book },
    { path: '/history', label: 'REGISTROS', icon: History },
    { path: '/ranking', label: 'RANKING', icon: Trophy },
    { path: '/class', label: 'CLASSE', icon: UserCircle },
  ];

  if (location.pathname === '/login' || location.pathname === '/register') return null;

  return (
    <>
      {/* Mobile Toggle */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed top-4 right-4 z-[100] p-2 bg-purple-neon text-black rounded border border-white/20 shadow-[0_0_15px_rgba(170,59,255,0.5)]"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Sidebar Navigation */}
      <nav className={`fixed top-0 left-0 h-full bg-black/95 border-r border-purple-neon/30 z-50 transition-all duration-300 w-64 ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'} lg:w-20 hover:lg:w-64 group shadow-[5px_0_30px_rgba(0,0,0,0.5)] overflow-hidden flex flex-col`}>
        <div className="p-4 flex items-center gap-4 mb-8 border-b border-white/5">
          <div className="w-10 h-10 bg-purple-neon rounded flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(170,59,255,0.4)]">
            <span className="font-black text-black text-xl italic">S</span>
          </div>
          <span className="font-black tracking-tighter text-white opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap text-lg italic">HUNTER <span className="text-purple-neon">SYSTEM</span></span>
        </div>

        <div className="flex-1 px-3 space-y-4">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={`flex items-center gap-4 p-3 rounded transition-all relative overflow-hidden group/item ${
                  isActive 
                    ? 'text-purple-neon bg-purple-neon/10 border-r-4 border-purple-neon' 
                    : 'text-dim hover:text-white hover:bg-white/5'
                }`}
              >
                <Icon size={24} className="shrink-0" />
                <span className="font-black tracking-widest text-[10px] opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                  {item.label}
                </span>
                
                {isActive && <div className="absolute top-0 right-0 w-1 h-full bg-purple-neon animate-pulse shadow-[0_0_10px_rgba(170,59,255,0.8)]"></div>}
              </Link>
            );
          })}
        </div>

        <div className="p-4 border-t border-white/5 bg-white/5">
          <div className="flex items-center gap-3">
             <div className="w-8 h-8 rounded-full bg-black border border-purple-neon/40 flex items-center justify-center shrink-0">
               <UserCircle size={20} className="text-dim" />
             </div>
             <div className="opacity-0 group-hover:opacity-100 transition-opacity overflow-hidden">
               <p className="text-[10px] font-bold text-white truncate">HUNTER_NAME</p>
               <p className="text-[8px] text-purple-neon uppercase animate-pulse">STATUS: ONLINE</p>
             </div>
          </div>
        </div>
      </nav>

      {/* Main Content Padding */}
      <div className="lg:pl-20"></div>
    </>
  );
}
