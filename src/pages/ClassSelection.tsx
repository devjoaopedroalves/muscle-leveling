import { usePlayerStore } from '../store/usePlayerStore';
import { Shield, Sword, Zap, Brain, HeartPulse, UserCircle } from 'lucide-react';
import { playSound } from '../utils/audio';

const CLASSES = [
  { id: 'Guerreiro', name: 'Guerreiro', icon: Sword, desc: 'Foco em Força e Hipertrofia.', color: 'text-red-500' },
  { id: 'Assassino', name: 'Assassino', icon: Zap, desc: 'Foco em Agilidade e Endurance.', color: 'text-purple-400' },
  { id: 'Tanque', name: 'Tanque', icon: Shield, desc: 'Foco em Vitalidade e Resistência.', color: 'text-blue-400' },
  { id: 'Mago', name: 'Mago', icon: Brain, desc: 'Foco em Inteligência e Técnica.', color: 'text-cyan-400' },
  { id: 'Curandeiro', name: 'Curandeiro', icon: HeartPulse, desc: 'Foco em Recuperação e Longevidade.', color: 'text-green-400' },
];

export function ClassSelection() {
  const { hunterClass, setHunterClass } = usePlayerStore();

  const handleSelect = (id: any) => {
    playSound('click');
    setHunterClass(id);
    alert(`CLASSE ${id.toUpperCase()} SELECIONADA! Suas habilidades despertaram.`);
  };

  return (
    <div className="container mx-auto p-4 max-w-2xl mb-24">
      <div className="flex items-center gap-4 mb-8">
        <div className="p-3 bg-purple-neon/20 rounded-lg border border-purple-neon/50">
          <UserCircle className="text-purple-neon" size={32} />
        </div>
        <div>
          <h1 className="text-3xl font-black tracking-tighter uppercase italic">
            Seleção de <span className="text-purple-neon">Classe</span>
          </h1>
          <p className="hud-label">Escolha seu caminho de evolução</p>
        </div>
      </div>

      <div className="grid gap-4">
        {CLASSES.map((cls) => (
          <div 
            key={cls.id}
            onClick={() => handleSelect(cls.id)}
            className={`status-card p-6 flex items-center justify-between cursor-pointer transition-all hover:border-purple-neon ${hunterClass === cls.id ? 'border-purple-neon bg-purple-neon/5' : ''}`}
          >
            <div className="flex items-center gap-6">
              <div className={`p-4 rounded bg-black/40 border border-white/5 ${cls.color} group-hover:scale-110 transition-transform`}>
                <cls.icon size={32} />
              </div>
              <div>
                <h3 className="font-black text-xl tracking-widest">{cls.name.toUpperCase()}</h3>
                <p className="text-xs text-dim">{cls.desc}</p>
              </div>
            </div>
            {hunterClass === cls.id && (
              <div className="text-[10px] font-bold text-purple-neon animate-pulse">CLASSE ATIVA</div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
