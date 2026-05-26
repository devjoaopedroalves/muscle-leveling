import { usePlayerStore } from '../store/usePlayerStore';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export function History() {
  const { history, cardioHistory } = usePlayerStore();

  const chartData = history.slice().reverse().map(h => ({
    date: new Date(h.date).toLocaleDateString(),
    volume: h.volume
  }));

  return (
    <div className="container mx-auto p-4 max-w-2xl mb-20">
      <h1 className="text-3xl font-bold tracking-widest text-purple-neon mb-8">HISTÓRICO</h1>

      {/* Volume Chart */}
      <div className="status-card p-6 mb-8">
        <h3 className="text-sm text-dim mb-4 uppercase tracking-widest">Progressão de Volume</h3>
        <div className="h-48 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#2e303a" />
              <XAxis dataKey="date" stroke="#9ca3af" fontSize={10} />
              <YAxis stroke="#9ca3af" fontSize={10} />
              <Tooltip 
                contentStyle={{ background: '#16171d', border: '1px solid #aa3bff', color: '#fff' }}
                itemStyle={{ color: '#aa3bff' }}
              />
              <Line type="monotone" dataKey="volume" stroke="#aa3bff" strokeWidth={2} dot={{ fill: '#aa3bff' }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-sm text-dim uppercase tracking-widest">Registros Recentes</h3>
        {history.length === 0 && <p className="text-dim text-center py-10 italic">Nenhum registro encontrado.</p>}
        
        {history.map((h, i) => (
          <div key={i} className="status-card p-4 flex justify-between items-center bg-bg-card/50">
            <div>
              <p className="font-bold text-sm">{new Date(h.date).toLocaleDateString()}</p>
              <p className="text-[10px] text-dim">{h.log.length} exercícios concluídos</p>
            </div>
            <div className="text-right">
              <p className="text-purple-neon font-bold">{h.volume} kg</p>
              <p className="text-[10px] text-dim">Volume Total</p>
            </div>
          </div>
        ))}

        {cardioHistory.map((c, i) => (
          <div key={`cardio-${i}`} className="status-card p-4 border-l-4 border-blue-500 flex justify-between items-center bg-bg-card/50">
             <div>
              <p className="font-bold text-sm">{new Date(c.date).toLocaleDateString()} - CARDIO</p>
              <p className="text-[10px] text-dim">{c.type} | {c.duration} min</p>
            </div>
            <div className="text-right">
              <p className="text-blue-400 font-bold">+{c.xp} XP</p>
              <p className="text-[10px] text-dim">{c.intensity.toUpperCase()}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
