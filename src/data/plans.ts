export interface TrainingPlan {
  id: string;
  name: string;
  difficulty: 'Iniciante' | 'Intermediário' | 'Avançado';
  description: string;
  exercises: { name: string; sets: number; reps: string }[];
}

export const trainingPlans: TrainingPlan[] = [
  {
    id: 'beg-1',
    name: 'Caminho do Iniciante (Full Body)',
    difficulty: 'Iniciante',
    description: 'Foco em adaptação e técnica básica para novos caçadores.',
    exercises: [
      { name: 'Agachamento Livre (Barra)', sets: 3, reps: '12-15' },
      { name: 'Supino Reto (Barra)', sets: 3, reps: '10-12' },
      { name: 'Puxada Frontal (Pulley)', sets: 3, reps: '10-12' },
      { name: 'Desenvolvimento Militar', sets: 2, reps: '12' },
      { name: 'Prancha Isométrica', sets: 3, reps: '30s' }
    ]
  },
  {
    id: 'int-1',
    name: 'Despertar de Poder (Push/Pull/Legs)',
    difficulty: 'Intermediário',
    description: 'Volume aumentado para hipertrofia e ganho de força real.',
    exercises: [
      { name: 'Supino Inclinado (Halteres)', sets: 4, reps: '8-10' },
      { name: 'Desenvolvimento Militar', sets: 3, reps: '8-10' },
      { name: 'Mergulho em Paralelas', sets: 3, reps: 'Falha' },
      { name: 'Elevação Lateral', sets: 3, reps: '15' }
    ]
  },
  {
    id: 'adv-1',
    name: 'Soberania Hunter (Heavy Duty/Volume)',
    difficulty: 'Avançado',
    description: 'Treino de alta intensidade para quem já atingiu o Rank A.',
    exercises: [
      { name: 'Agachamento Livre (Barra)', sets: 5, reps: '5-8' },
      { name: 'Levantamento Terra', sets: 3, reps: '5' },
      { name: 'Leg Press 45', sets: 4, reps: '12-15 (Pausa-Descanso)' },
      { name: 'Stiff (Barra)', sets: 4, reps: '10' }
    ]
  }
];
