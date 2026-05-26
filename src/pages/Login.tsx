import { useState } from 'react';
import { supabase } from '../lib/supabase';
import { Link } from 'react-router-dom';

export function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const { error } = await supabase.auth.signInWithPassword({
      email, password
    });
    if (error) alert("Credenciais inválidas, Caçador.");
    else window.location.href = '/dashboard';
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
       <form onSubmit={handleLogin} className="status-card flex flex-col gap-6 p-10 w-full max-w-md">
         <div className="text-center mb-4">
           <h1 className="text-3xl font-bold tracking-widest text-purple-neon">SISTEMA REATIVADO</h1>
           <p className="text-dim text-xs mt-2 uppercase tracking-widest">Acesso ao Ranking de Caçadores</p>
         </div>
         
         <div className="flex flex-col gap-4">
           <input type="email" onChange={e => setEmail(e.target.value)} className="ex-input" placeholder="E-MAIL DO CAÇADOR" />
           <input type="password" onChange={e => setPassword(e.target.value)} className="ex-input" placeholder="SENHA" />
         </div>

         <button type="submit" className="btn-primary w-full py-4 text-lg">
           ENTRAR NAS DUNGEONS
         </button>
         
          <p className="text-[10px] text-center text-dim uppercase tracking-tighter mt-4">
            Ainda não é um Caçador? <Link to="/register" className="text-purple-neon underline">Despertar Agora</Link>
          </p>
          
          <p className="text-[10px] text-center text-dim uppercase tracking-tighter mt-2">
            Aviso: O despertar tardio pode resultar em penalidades de XP.
          </p>
       </form>
    </div>
  );
}