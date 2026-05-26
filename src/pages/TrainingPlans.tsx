import { trainingPlans } from '../data/plans';
import { BookOpen, Shield, Sword, Crown } from 'lucide-react';
import { playSound } from '../utils/audio';

export function TrainingPlans() {
  const getDifficultyIcon = (diff: string) => {
    if (diff === 'Iniciante') return <Shield size={20} className="text-green-500" />;
    if (diff === 'Intermediário') return <Sword size={20} className="text-blue-500" />;
    return <Crown size={20} className="text-gold-rank" />;
  };

  const handleEquip = () => {
    playSound('click');
    alert(`PLANILHA SELECIONADA! Os exercícios serão carregados na sua próxima Instância.`);
  };

  return (
    <div className="container mx-auto p-4 max-w-2xl mb-24">
      <div className="flex items-center gap-4 mb-8">
        <div className="p-3 bg-purple-neon/20 rounded-lg border border-purple-neon/50">
          <BookOpen className="text-purple-neon" size={32} />
        </div>
        <div>
          <h1 className="text-3xl font-black tracking-tighter uppercase italic">
            Fichas de <span className="text-purple-neon">Treino</span>
          </h1>
          <p className="hud-label">Escolha sua trilha de evolução</p>
        </div>
      </div>

      <div className="space-y-6">
        {trainingPlans.map((plan) => (
          <div key={plan.id} className="status-card p-6 group">
            <div className="flex justify-between items-start mb-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  {getDifficultyIcon(plan.difficulty)}
                  <span className={`text-[10px] font-bold uppercase tracking-widest ${plan.difficulty === 'Avançado' ? 'text-gold-rank' : plan.difficulty === 'Intermediário' ? 'text-blue-400' : 'text-green-400'}`}>
                    {plan.difficulty}
                  </span>
                </div>
                <h3 className="text-xl font-bold tracking-widest text-white group-hover:text-purple-neon transition-colors">
                  {plan.name}
                </h3>
              </div>
              <button 
                onClick={handleEquip}
                className="btn-primary py-2 px-4 text-xs"
              >
                EQUIPAR
              </button>
            </div>

            <p className="text-xs text-dim mb-4 leading-relaxed">
              {plan.description}
            </p>

            <div className="bg-black/20 rounded p-4 border border-white/5">
              <div className="hud-label mb-3">Lista de Atividades</div>
              <div className="grid gap-2">
                {plan.exercises.map((ex, i) => (
                  <div key={i} className="flex justify-between items-center text-[11px] font-mono py-1 border-b border-white/5 last:border-0 opacity-80">
                    <span className="text-white uppercase">{ex.name}</span>
                    <span className="text-purple-neon">{ex.sets}x {ex.reps}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
