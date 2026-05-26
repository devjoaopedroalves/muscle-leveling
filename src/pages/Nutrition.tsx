import { useState } from 'react';
import { calculateTDEE } from '../utils/math';

export function Nutrition() {
  const [data, setData] = useState({ weight: 70, height: 175, age: 25, gender: 'M', activity: 1.55 });
  const [tdee, setTdee] = useState<number | null>(null);

  const handleCalculate = () => {
    const result = calculateTDEE(data.weight, data.height, data.age, data.gender as 'M'|'F', data.activity);
    setTdee(result);
  };

  return (
    <div className="container mx-auto p-4 max-w-lg">
      <h2 className="text-2xl font-bold text-purple-neon mb-8">ANÁLISE CORPORAL</h2>
      <div className="status-card p-6 flex flex-col gap-6 mb-8">
        <div className="flex flex-col">
          <label className="text-[10px] text-dim mb-1 font-bold">PESO ATUAL (KG)</label>
          <input type="number" placeholder="70" className="ex-input" onChange={e => setData({...data, weight: Number(e.target.value)})} />
        </div>
        <div className="flex flex-col">
          <label className="text-[10px] text-dim mb-1 font-bold">ALTURA (CM)</label>
          <input type="number" placeholder="175" className="ex-input" onChange={e => setData({...data, height: Number(e.target.value)})} />
        </div>
        <div className="flex flex-col">
          <label className="text-[10px] text-dim mb-1 font-bold">IDADE</label>
          <input type="number" placeholder="25" className="ex-input" onChange={e => setData({...data, age: Number(e.target.value)})} />
        </div>
        <div className="flex flex-col">
          <label className="text-[10px] text-dim mb-1 font-bold">NÍVEL DE ATIVIDADE</label>
          <select className="ex-input" onChange={e => setData({...data, activity: Number(e.target.value)})}>
            <option value={1.2}>Sedentário</option>
            <option value={1.55}>Moderado (3-5 dias/semana)</option>
            <option value={1.725}>Intenso (6-7 dias/semana)</option>
            <option value={1.9}>Atleta Extremo</option>
          </select>
        </div>
        <button onClick={handleCalculate} className="btn-primary mt-4">CALCULAR METABOLISMO</button>
      </div>

      {tdee && (
        <div className="status-card border-purple-neon p-6 animate-pulse">
          <h3 className="text-xl text-purple-neon font-bold mb-4">GASTO ENERGÉTICO DIÁRIO</h3>
          <div className="space-y-3">
            <div className="flex justify-between border-b border-dim/20 pb-2">
              <span className="text-dim text-sm">Manutenção</span>
              <span className="font-bold">{tdee} kcal</span>
            </div>
            <div className="flex justify-between border-b border-dim/20 pb-2">
              <span className="text-dim text-sm">Déficit (Cutting)</span>
              <span className="font-bold text-blue-400">{tdee - 500} kcal</span>
            </div>
            <div className="flex justify-between">
              <span className="text-dim text-sm">Superávit (Bulking)</span>
              <span className="font-bold text-red-400">{tdee + 300} kcal</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
