import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { Trophy, Medal } from 'lucide-react';

interface Hunter {
  id: string;
  nickname: string;
  level: number;
  xp: number;
}

export function Ranking() {
  const [topHunters, setTopHunters] = useState<Hunter[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRanking = async () => {
      const { data, error } = await supabase
        .from('profiles')
        .select('id, nickname, level, xp')
        .order('xp', { ascending: false })
        .limit(20);

      if (!error && data) {
        setTopHunters(data);
      }
      setLoading(false);
    };

    fetchRanking();
  }, []);

  const getRankColor = (index: number) => {
    if (index === 0) return 'text-gold-rank border-gold-rank';
    if (index === 1) return 'text-slate-300 border-slate-300';
    if (index === 2) return 'text-orange-500 border-orange-500';
    return 'text-white border-purple-neon/20';
  };

  return (
    <div className="container mx-auto p-4 max-w-2xl mb-24">
      <div className="flex items-center gap-4 mb-8">
        <div className="p-3 bg-purple-neon/20 rounded-lg border border-purple-neon/50">
          <Trophy className="text-purple-neon" size={32} />
        </div>
        <div>
          <h1 className="text-3xl font-black tracking-tighter uppercase italic">
            Quadro de <span className="text-purple-neon">Honra</span>
          </h1>
          <p className="hud-label">Os 20 Maiores Caçadores da Instância</p>
        </div>
      </div>

      {loading ? (
        <div className="status-card p-12 flex flex-col items-center gap-4">
          <div className="w-10 h-10 border-4 border-purple-neon border-t-transparent rounded-full animate-spin"></div>
          <p className="hud-label animate-pulse">Sincronizando Ranking...</p>
        </div>
      ) : (
        <div className="space-y-4">
          {topHunters.map((hunter, index) => (
            <div 
              key={hunter.id} 
              className={`status-card p-6 flex justify-between items-center transition-all hover:scale-[1.02] active:scale-95 cursor-pointer ${index < 3 ? 'border-l-4' : 'border-l-1'}`}
              style={{ borderColor: index < 3 ? (index === 0 ? '#ffd700' : index === 1 ? '#cbd5e1' : '#f97316') : '' }}
            >
              <div className="flex items-center gap-6">
                <div className={`w-10 h-10 flex items-center justify-center font-black text-xl italic ${getRankColor(index)}`}>
                  #{index + 1}
                </div>
                <div>
                  <h3 className="font-bold tracking-widest text-lg uppercase truncate max-w-[150px]">
                    {hunter.nickname || 'Anônimo'}
                  </h3>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-[10px] bg-purple-neon/10 text-purple-neon px-1.5 py-0.5 rounded border border-purple-neon/20">
                      LV {hunter.level}
                    </span>
                    <span className="text-[9px] text-dim font-mono tracking-tighter">{hunter.xp.toLocaleString()} XP TOTAL</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-end">
                {index === 0 && <Medal className="text-gold-rank mb-1" size={20} />}
                <div className="hud-label opacity-50">Status</div>
                <div className="text-[10px] font-bold text-green-500 uppercase">Online</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
