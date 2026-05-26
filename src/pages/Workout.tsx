import { useEffect, useState } from 'react';
import { usePlayerStore, useAppStore } from '../store/usePlayerStore';
import { calculateExerciseXP } from '../utils/math';
import { playSound } from '../utils/audio';
import { exerciseLibrary } from '../data/exercises';
import { Search, Plus, Trash2 } from 'lucide-react';

export function Workout() {
  const { addXP, saveWorkout, personalRecords, addCardio } = usePlayerStore();
  const { isResting, restTimeLeft, startRest, tickRest } = useAppStore();
  
  const [sessionExercises, setSessionExercises] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedMuscle, setSelectedMuscle] = useState<string>('Todos');
  const [showLibrary, setShowLibrary] = useState(false);
  const [trainingMode, setTrainingMode] = useState<'strength' | 'cardio'>('strength');

  const muscleGroups = ['Todos', 'Peito', 'Costas', 'Pernas', 'Ombros', 'Bíceps', 'Tríceps', 'Abdômen', 'Core'];

  // Cardio State
  const [cardioDuration, setCardioDuration] = useState(0);
  const [cardioIntensity, setCardioIntensity] = useState<'low' | 'medium' | 'high'>('medium');
  const [cardioType, setCardioType] = useState('Corrida');

  // Timer Effect
  useEffect(() => {
    let interval: any;
    if (isResting && restTimeLeft > 0) {
      interval = setInterval(() => tickRest(), 1000);
    }
    return () => clearInterval(interval);
  }, [isResting, restTimeLeft, tickRest]);

  const addExercise = (ex: any) => {
    setSessionExercises([...sessionExercises, { ...ex, sets: 0, reps: 0, weight: 0, isPR: false }]);
    setShowLibrary(false);
    setSearchTerm('');
    playSound('click');
  };

  const removeExercise = (idx: number) => {
    setSessionExercises(sessionExercises.filter((_, i) => i !== idx));
    playSound('click');
  };

  const finishWorkout = () => {
    if (sessionExercises.length === 0) return alert("Adicione pelo menos um exercício, Caçador!");

    let totalVolume = 0;
    let totalXp = 0;

    const workoutLog = sessionExercises.map(ex => {
      const prevPR = personalRecords[ex.name] || 0;
      const isRecord = ex.weight > prevPR && ex.weight > 0;
      if (isRecord) playSound('pr');
      
      const xp = calculateExerciseXP(ex.sets, ex.reps, ex.weight, ex.isCompound, isRecord, 8);
      totalXp += xp;
      totalVolume += (ex.sets * ex.reps * ex.weight);

      return { ...ex, isPR: isRecord, xpEarned: xp };
    });

    saveWorkout({
      date: new Date().toISOString(),
      volume: totalVolume,
      xp: totalXp,
      log: workoutLog
    });

    addXP(totalXp);
    playSound('levelUp');
    
    alert(`⚡ TREINO CONCLUÍDO! +${totalXp} XP GANHOS!`);
    window.location.href = '/';
  };

  const finishCardio = () => {
    if (cardioDuration <= 0) return alert("Insira a duração do cardio!");
    
    const xpPerMin = cardioIntensity === 'high' ? 10 : cardioIntensity === 'medium' ? 7 : 5;
    const xp = cardioDuration * xpPerMin;

    addCardio({
      date: new Date().toISOString(),
      type: cardioType,
      duration: cardioDuration,
      intensity: cardioIntensity,
      xp: xp
    });

    playSound('levelUp');
    alert(`⚡ CARDIO CONCLUÍDO! +${xp} XP GANHOS!`);
    window.location.href = '/';
  };

  const filteredExercises = exerciseLibrary.filter(ex => {
    const matchesSearch = ex.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesMuscle = selectedMuscle === 'Todos' || ex.muscleGroup === selectedMuscle;
    return matchesSearch && matchesMuscle;
  });

  return (
    <div className="container mx-auto p-4 max-w-lg mb-24">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-purple-neon tracking-widest uppercase">Instância</h2>
        <div className="flex bg-bg-card rounded border border-border-glow p-1">
          <button 
            onClick={() => setTrainingMode('strength')}
            className={`px-3 py-1 text-[10px] font-bold uppercase transition-all ${trainingMode === 'strength' ? 'bg-purple-neon text-white' : 'text-dim'}`}
          >
            FORÇA
          </button>
          <button 
            onClick={() => setTrainingMode('cardio')}
            className={`px-3 py-1 text-[10px] font-bold uppercase transition-all ${trainingMode === 'cardio' ? 'bg-purple-neon text-white' : 'text-dim'}`}
          >
            CARDIO
          </button>
        </div>
      </div>

      {trainingMode === 'strength' ? (
        <>
          {sessionExercises.map((ex, idx) => (
            <div key={idx} className="status-card p-4 mb-6 relative group">
              <button 
                onClick={() => removeExercise(idx)}
                className="absolute -top-2 -right-2 bg-red-500 rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <Trash2 size={12} />
              </button>

              <div className="flex justify-between mb-4">
                <div>
                  <span className="font-bold tracking-widest block uppercase text-sm">{ex.name}</span>
                  <span className="text-[10px] text-dim uppercase">{ex.muscleGroup}</span>
                </div>
                <button 
                  onClick={() => { playSound('click'); startRest(60); }} 
                  className="text-[10px] border border-dim px-2 h-6 text-dim hover:border-purple-neon hover:text-purple-neon"
                >
                  60s
                </button>
              </div>
              
              <div className="grid grid-cols-3 gap-3">
                <div className="flex flex-col">
                  <label className="text-[10px] text-dim mb-1">SÉRIES</label>
                  <input type="number" className="ex-input w-full text-center" 
                    onChange={(e) => {
                      const newEx = [...sessionExercises];
                      newEx[idx].sets = Number(e.target.value);
                      setSessionExercises(newEx);
                    }} 
                  />
                </div>
                <div className="flex flex-col">
                  <label className="text-[10px] text-dim mb-1">REPS</label>
                  <input type="number" className="ex-input w-full text-center"
                    onChange={(e) => {
                      const newEx = [...sessionExercises];
                      newEx[idx].reps = Number(e.target.value);
                      setSessionExercises(newEx);
                    }} 
                  />
                </div>
                <div className="flex flex-col">
                  <label className="text-[10px] text-dim mb-1 font-bold tracking-tighter">PESO (KG)</label>
                  <input type="number" className="ex-input w-full text-center border-dim/50"
                    placeholder={personalRecords[ex.name] ? `PR: ${personalRecords[ex.name]}` : '0'}
                    onChange={(e) => {
                      const newEx = [...sessionExercises];
                      newEx[idx].weight = Number(e.target.value);
                      setSessionExercises(newEx);
                    }} 
                  />
                </div>
              </div>
            </div>
          ))}

          <button 
            onClick={() => setShowLibrary(true)}
            className="w-full border-2 border-dashed border-border-glow p-4 rounded text-dim hover:text-purple-neon hover:border-purple-neon transition-all flex items-center justify-center gap-2 mb-6"
          >
            <Plus size={18} /> ADICIONAR EXERCÍCIO
          </button>
          
          {sessionExercises.length > 0 && (
            <button onClick={finishWorkout} className="btn-primary w-full py-4 text-xl">
              CONCLUIR INSTÂNCIA
            </button>
          )}
        </>
      ) : (
        <div className="status-card p-6">
           <h3 className="text-purple-neon font-bold tracking-widest mb-6 uppercase text-sm">Registro de Cardio</h3>
           <div className="space-y-6">
             <div>
               <label className="text-[10px] text-dim block mb-2 uppercase">Tipo de Atividade</label>
               <input 
                 type="text" 
                 className="ex-input w-full" 
                 value={cardioType} 
                 onChange={e => setCardioType(e.target.value)}
                 placeholder="ex: Corrida, Bike, Elíptico"
               />
             </div>
             <div className="grid grid-cols-2 gap-4">
               <div>
                  <label className="text-[10px] text-dim block mb-2 uppercase">Duração (Min)</label>
                  <input 
                    type="number" 
                    className="ex-input w-full" 
                    onChange={e => setCardioDuration(Number(e.target.value))}
                  />
               </div>
               <div>
                  <label className="text-[10px] text-dim block mb-2 uppercase">Intensidade</label>
                  <select 
                    className="ex-input w-full bg-transparent"
                    onChange={e => setCardioIntensity(e.target.value as any)}
                  >
                    <option value="low">BAIXA</option>
                    <option value="medium" selected>MÉDIA</option>
                    <option value="high">ALTA</option>
                  </select>
               </div>
             </div>
             <button onClick={finishCardio} className="btn-primary w-full py-4 mt-4">
               FINALIZAR CARDIO
             </button>
           </div>
        </div>
      )}

      {/* Library Modal */}
      {showLibrary && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-[100] p-4 flex items-center justify-center">
          <div className="status-card w-full max-w-md max-h-[80vh] flex flex-col p-6">
            <div className="flex justify-between items-center mb-6">
               <h3 className="font-bold tracking-widest text-purple-neon">BIBLIOTECA</h3>
               <button onClick={() => setShowLibrary(false)} className="text-dim hover:text-white">X</button>
            </div>
            
            <div className="flex flex-wrap gap-2 mb-4 overflow-x-auto pb-2 scrollbar-hide">
              {muscleGroups.map(group => (
                <button
                  key={group}
                  onClick={() => setSelectedMuscle(group)}
                  className={`px-3 py-1 text-[9px] font-bold border rounded transition-all whitespace-nowrap ${selectedMuscle === group ? 'bg-purple-neon border-purple-neon text-white' : 'border-purple-neon/30 text-dim hover:border-purple-neon'}`}
                >
                  {group.toUpperCase()}
                </button>
              ))}
            </div>

            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-dim" size={16} />
              <input 
                type="text" 
                placeholder="PROCURAR EXERCÍCIO..." 
                className="ex-input w-full pl-10 text-xs"
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
              />
            </div>

            <div className="overflow-y-auto flex-1 space-y-2 pr-2">
              {filteredExercises.map(ex => (
                <button 
                  key={ex.id}
                  onClick={() => addExercise(ex)}
                  className="w-full p-4 bg-white/5 hover:bg-purple-neon/10 border border-transparent hover:border-purple-neon/30 text-left transition-all active:scale-95"
                >
                  <p className="font-bold text-sm tracking-wide">{ex.name}</p>
                  <p className="text-[10px] text-dim uppercase">{ex.muscleGroup}</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
