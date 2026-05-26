import { usePlayerStore } from '../store/usePlayerStore';
import { xpRequiredForLevel } from '../utils/math';

export function Dashboard() {
  const { level, xp, attributes } = usePlayerStore();
  
  const currentLevelXP = xpRequiredForLevel(level);
  const nextLevelXP = xpRequiredForLevel(level + 1);
  const progressPercent = ((xp - currentLevelXP) / (nextLevelXP - currentLevelXP)) * 100;

  const getRank = (lvl: number) => {
    if (lvl <= 5) return { name: 'E', color: 'text-gray-400' };
    if (lvl <= 10) return { name: 'D', color: 'text-green-500' };
    if (lvl <= 15) return { name: 'C', color: 'text-blue-500' };
    if (lvl <= 20) return { name: 'B', color: 'text-purple-500' };
    if (lvl <= 25) return { name: 'A', color: 'text-red-500' };
    return { name: 'S', color: 'text-gold-rank' };
  };

  const rank = getRank(level);

  return (
    <div className="container mx-auto p-4 max-w-2xl mb-24 relative">
      {/* Top Profile Section */}
      <div className="status-card p-8 mb-6 border-b-2 border-purple-neon">
        <div className="flex justify-between items-start mb-8">
          <div>
            <div className="hud-label mb-1 text-purple-neon">Hunter Identification</div>
            <h1 className="text-4xl font-black tracking-tighter text-white leading-tight glitch-text">
              SISTEMA <span className="text-purple-neon italic">LEVELING</span>
            </h1>
            <div className="flex items-center gap-2 mt-2">
              <span className="bg-purple-neon/20 text-purple-neon px-2 py-0.5 rounded text-[10px] font-bold border border-purple-neon/30">
                NÍVEL {level}
              </span>
              <span className="text-[10px] text-dim font-mono">{xp} / {nextLevelXP} XP Total</span>
            </div>
          </div>
          <div className="flex flex-col items-end">
            <div className="hud-label mb-1">Rank de Força</div>
            <div className={`rank-badge text-4xl font-black ${rank.color} select-none`}>
              {rank.name}
            </div>
          </div>
        </div>
        
        <div className="relative pt-4">
          <div className="flex justify-between text-[10px] mb-2 font-bold tracking-widest uppercase text-purple-neon/80">
            <span>Progresso de Experiência</span>
            <span>{Math.round(progressPercent)}%</span>
          </div>
          <div className="xp-bar-container">
            <div className="xp-bar-fill" style={{ width: `${progressPercent}%` }}></div>
          </div>
          <div className="mt-2 text-[9px] text-dim font-mono tracking-tighter uppercase text-right">
            Faltam {nextLevelXP - xp} XP para o despertar {level + 1}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-10">
        {[
          { label: 'FORÇA', value: attributes.strength, color: 'text-red-500', icon: '⚡' },
          { label: 'RESISTÊNCIA', value: attributes.endurance, color: 'text-blue-400', icon: '🔋' },
          { label: 'HIPERTROFIA', value: attributes.hypertrophy, color: 'text-purple-400', icon: '💪' },
          { label: 'VITALIDADE', value: attributes.vigor, color: 'text-yellow-500', icon: '🦴' },
        ].map((stat, i) => (
          <div key={i} className="status-card p-6 flex flex-col items-center group cursor-default relative">
            <div className="absolute top-2 left-2 text-[8px] opacity-30 font-mono">ID: {i+100}</div>
            <div className="hud-label mb-2 opacity-70 italic">{stat.label}</div>
            <div className={`numeric-display mb-1 transition-all group-hover:scale-110 ${stat.color}`}>
              {stat.value}
            </div>
            <div className="text-[10px] text-dim flex items-center gap-1">
              <span className="animate-pulse">{stat.icon}</span> 
              <span>STABILITY {Math.random().toFixed(2)}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="space-y-4">
        <h3 className="text-sm font-bold tracking-widest text-dim uppercase">Missões Diárias</h3>
        {usePlayerStore.getState().quests.map((quest) => (
          <div key={quest.id} className={`status-card p-4 border-l-4 transition-all ${quest.completed ? 'border-green-500 opacity-60' : 'border-purple-neon'}`}>
            <div className="flex justify-between items-start">
              <div>
                <h4 className={`text-sm font-bold ${quest.completed ? 'line-through' : ''}`}>{quest.title}</h4>
                <p className="text-[10px] text-dim">{quest.description}</p>
              </div>
              <span className="text-xs font-mono text-purple-neon">+{quest.rewardXP} XP</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
