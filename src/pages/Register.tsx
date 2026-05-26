import { useState } from 'react';
import { supabase } from '../lib/supabase';
import { Link } from 'react-router-dom';

export function Register() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [nickname, setNickname] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const { error } = await supabase.auth.signUp({
      email, 
      password,
      options: {
        data: { nickname }
      }
    });
    
    setLoading(false);
    if (error) alert(error.message);
    else alert("Inscrição concluída! Verifique seu e-mail para confirmar o despertar.");
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
       <form onSubmit={handleRegister} className="status-card flex flex-col gap-6 p-10 w-full max-w-md">
         <div className="text-center mb-4">
           <h1 className="text-3xl font-bold tracking-widest text-purple-neon">DESPERTAR</h1>
           <p className="text-dim text-xs mt-2 uppercase tracking-widest">Torne-se um Caçador de Elite</p>
         </div>
         
         <div className="flex flex-col gap-4">
            <input 
              type="text" 
              required
              onChange={e => setNickname(e.target.value)} 
              className="ex-input" 
              placeholder="NOME DE CAÇADOR (NICKNAME)" 
            />
            <input 
              type="email" 
              required
              onChange={e => setEmail(e.target.value)} 
              className="ex-input" 
              placeholder="E-MAIL" 
            />
           <input 
             type="password" 
             required
             onChange={e => setPassword(e.target.value)} 
             className="ex-input" 
             placeholder="SENHA" 
           />
         </div>

         <button type="submit" disabled={loading} className="btn-primary w-full py-4 text-lg">
           {loading ? 'DESPERTANDO...' : 'INICIAR REGISTRO'}
         </button>
         
         <p className="text-[10px] text-center text-dim uppercase tracking-tighter">
           Já possui registro? <Link to="/login" className="text-purple-neon underline">Faça Login</Link>
         </p>
       </form>
    </div>
  );
}
