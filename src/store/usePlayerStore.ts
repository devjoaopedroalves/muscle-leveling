import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { getLevelFromXP } from '../utils/math';
import { playSound } from '../utils/audio';
import { supabase } from '../lib/supabase';

interface WorkoutLog {
  date: string;
  volume: number;
  xp: number;
  log: any[];
}

interface CardioLog {
  date: string;
  type: string;
  duration: number; // minutes
  intensity: 'low' | 'medium' | 'high';
  xp: number;
}

interface Quest {
  id: string;
  title: string;
  description: string;
  rewardXP: number;
  completed: boolean;
}

interface PlayerState {
  level: number;
  xp: number;
  attributes: {
    strength: number;
    endurance: number;
    hypertrophy: number;
    vigor: number;
  };
  fatigue: number;
  history: WorkoutLog[];
  cardioHistory: CardioLog[];
  quests: Quest[];
  personalRecords: Record<string, number>; // exerciseName -> maxWeight
  hunterClass: 'Novato' | 'Guerreiro' | 'Mago' | 'Assassino' | 'Tanque' | 'Curandeiro';
  skills: string[];
  
  addXP: (amount: number) => void;
  saveWorkout: (workout: WorkoutLog) => void;
  addCardio: (cardio: CardioLog) => void;
  updateFatigue: (amount: number) => void;
  completeQuest: (questId: string) => void;
  resetDailyQuests: () => void;
  syncProfile: () => Promise<void>;
  setHunterClass: (newClass: 'Novato' | 'Guerreiro' | 'Mago' | 'Assassino' | 'Tanque' | 'Curandeiro') => void;
  unlockSkill: (skill: string) => void;
}

export const usePlayerStore = create<PlayerState>()(
  persist(
    (set) => ({
      level: 1,
      xp: 0,
      attributes: {
        strength: 1,
        endurance: 1,
        hypertrophy: 1,
        vigor: 10,
      },
      fatigue: 0,
      history: [],
      cardioHistory: [],
      quests: [
        { id: '1', title: 'Primeiro Passo', description: 'Complete um treino de força', rewardXP: 100, completed: false },
        { id: '2', title: 'Maratona Hunter', description: 'Corra por 30 minutos', rewardXP: 150, completed: false }
      ],
      personalRecords: {},
      hunterClass: 'Novato',
      skills: [],
      
      addXP: (amount) => set((state) => {
        const newXP = state.xp + amount;
        const newLevel = getLevelFromXP(newXP);
        if (newLevel > state.level) playSound('levelUp');
        
        setTimeout(() => usePlayerStore.getState().syncProfile(), 100);
        
        return { 
          xp: newXP, 
          level: newLevel,
          attributes: {
            ...state.attributes,
            strength: 1 + Math.floor(newLevel / 2),
            vigor: 10 + newLevel
          }
        };
      }),

      saveWorkout: (workout) => set((state) => {
        const newHistory = [workout, ...state.history];
        const newPRs = { ...state.personalRecords };
        
        workout.log.forEach((ex: any) => {
          if (!newPRs[ex.name] || ex.weight > newPRs[ex.name]) {
            newPRs[ex.name] = ex.weight;
          }
        });

        const hypertrophyGain = workout.volume > 5000 ? 1 : 0;

        setTimeout(() => usePlayerStore.getState().syncProfile(), 100);

        return {
          history: newHistory,
          personalRecords: newPRs,
          fatigue: Math.min(100, state.fatigue + 20),
          attributes: {
            ...state.attributes,
            hypertrophy: state.attributes.hypertrophy + hypertrophyGain
          }
        };
      }),

      addCardio: (cardio) => set((state) => {
        setTimeout(() => usePlayerStore.getState().syncProfile(), 100);
        return {
          cardioHistory: [cardio, ...state.cardioHistory],
          xp: state.xp + cardio.xp,
          attributes: {
            ...state.attributes,
            endurance: state.attributes.endurance + (cardio.duration > 20 ? 1 : 0)
          }
        };
      }),

      updateFatigue: (amount) => set((state) => ({
        fatigue: Math.max(0, Math.min(100, state.fatigue + amount))
      })),

      completeQuest: (id) => set((state) => ({
        quests: state.quests.map(q => q.id === id ? { ...q, completed: true } : q),
        xp: state.xp + (state.quests.find(q => q.id === id)?.rewardXP || 0)
      })),

      resetDailyQuests: () => set((state) => ({
        quests: state.quests.map(q => ({ ...q, completed: false }))
      })),

      syncProfile: async () => {
        const { xp, level, hunterClass, skills } = usePlayerStore.getState();
        const { data: { session } } = await supabase.auth.getSession();
        
        if (!session) return;

        await supabase.from('profiles').upsert({
          id: session.user.id,
          xp,
          level,
          hunter_class: hunterClass,
          skills,
          updated_at: new Date().toISOString()
        });
      },

      setHunterClass: (newClass: any) => set({ hunterClass: newClass }),
      unlockSkill: (skill: string) => set((state) => ({ skills: [...state.skills, skill] }))
    }),
    { name: 'hunter-storage' } 
  )
);

interface AppState {
  isResting: boolean;
  restTimeLeft: number;
  startRest: (seconds: number) => void;
  tickRest: () => void;
  streak: number;
  lastWorkoutDate: string | null;
  updateStreak: () => void;
  exportData: () => void;
  importData: (json: string) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      isResting: false,
      restTimeLeft: 0,

      startRest: (seconds) => {
        set({ isResting: true, restTimeLeft: seconds });
      },

      tickRest: () => {
        const { restTimeLeft } = get();
        if (restTimeLeft <= 1) {
          set({ isResting: false, restTimeLeft: 0 });
          playSound('restOver');
        } else {
          set({ restTimeLeft: restTimeLeft - 1 });
        }
      },

      streak: 0,
      lastWorkoutDate: null,

      updateStreak: () => {
        const today = new Date().toDateString();
        const { lastWorkoutDate, streak } = get();

        if (lastWorkoutDate === today) return;

        const yesterday = new Date(Date.now() - 86400000).toDateString();

        if (lastWorkoutDate === yesterday) {
          set({ streak: streak + 1, lastWorkoutDate: today });
        } else {
          set({ streak: 1, lastWorkoutDate: today });
        }
      },

      exportData: () => {
        // Pega o estado do localStorage diretamente para garantir tudo
        const hunterStorage = localStorage.getItem('hunter-storage');
        const appStorage = localStorage.getItem('muscle-leveling-state');
        const data = {
          player: hunterStorage ? JSON.parse(hunterStorage).state : null,
          app: appStorage ? JSON.parse(appStorage).state : null
        };
        const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(data));
        const dlAnchorElem = document.createElement('a');
        dlAnchorElem.setAttribute("href", dataStr);
        dlAnchorElem.setAttribute("download", "hunter_backup.json");
        dlAnchorElem.click();
      },

      importData: (json) => {
        try {
          const data = JSON.parse(json);
          if (data.player) {
             localStorage.setItem('hunter-storage', JSON.stringify({ state: data.player, version: 0 }));
          }
          if (data.app) {
             localStorage.setItem('muscle-leveling-state', JSON.stringify({ state: data.app, version: 0 }));
          }
          alert("DADOS RECUPERADOS! Recarregando sistema...");
          window.location.reload();
        } catch (e) {
          alert("ERRO AO IMPORTAR DADOS: Arquivo corrompido.");
        }
      }
    }),
    { name: 'muscle-leveling-state' }
  )
);