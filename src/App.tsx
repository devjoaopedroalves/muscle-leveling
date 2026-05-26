import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useEffect, useState, type ReactNode } from 'react';
import { supabase } from './lib/supabase';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { Dashboard } from './pages/Dashboard';
import { Workout } from './pages/Workout';
import { Nutrition } from './pages/Nutrition';
import { History } from './pages/History';
import { Ranking } from './pages/Ranking';
import { TrainingPlans } from './pages/TrainingPlans';
import { ClassSelection } from './pages/ClassSelection';
import { Navigation } from './components/Navigation';

// Componente para proteger rotas
const PrivateRoute = ({ children }: { children: ReactNode }) => {
  const [session, setSession] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setLoading(false);
    });
  }, []);

  if (loading) return <div className="text-purple text-center mt-20">Carregando Sistema...</div>;
  return session ? children : <Navigate to="/login" />;
};

export default function App() {
  return (
    <Router>
      <Navigation />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
        <Route path="/workout" element={<PrivateRoute><Workout /></PrivateRoute>} />
        <Route path="/history" element={<PrivateRoute><History /></PrivateRoute>} />
        <Route path="/nutrition" element={<PrivateRoute><Nutrition /></PrivateRoute>} />
        <Route path="/ranking" element={<PrivateRoute><Ranking /></PrivateRoute>} />
        <Route path="/plans" element={<PrivateRoute><TrainingPlans /></PrivateRoute>} />
        <Route path="/class" element={<PrivateRoute><ClassSelection /></PrivateRoute>} />
      </Routes>
    </Router>
  );
}
