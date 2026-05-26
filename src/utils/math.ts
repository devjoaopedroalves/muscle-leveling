// utils/math.ts

// 1. Cálculo de TDEE (Mifflin-St Jeor)
export const calculateTDEE = (weight: number, height: number, age: number, gender: 'M'|'F', activityFactor: number) => {
  let bmr = (10 * weight) + (6.25 * height) - (5 * age);
  bmr = gender === 'M' ? bmr + 5 : bmr - 161;
  return Math.round(bmr * activityFactor);
};

// 2. Lógica de XP do Treino
export const calculateExerciseXP = (sets: number, reps: number, weight: number, isCompound: boolean, isPR: boolean, rpe: number) => {
  const volume = sets * reps * weight;
  let baseXP = volume / 10; // 100kg total = 10 XP
  
  // Modificadores
  if (isCompound) baseXP *= 1.2; // Exercícios compostos dão 20% a mais
  if (isPR) baseXP *= 1.5;       // Bater PR dá 50% de bônus
  if (rpe >= 9) baseXP *= 1.1;   // Treino até a falha dá bônus
  
  return Math.round(baseXP);
};

// 3. Sistema de Leveling (Curva Exponencial)
export const getLevelFromXP = (totalXP: number) => {
  let level = 1;
  while (xpRequiredForLevel(level + 1) <= totalXP) {
    level++;
  }
  return level;
};

export const xpRequiredForLevel = (level: number) => {
  // Lv 1: 0, Lv 2: 300, Lv 3: 900, Lv 4: 1800...
  let total = 0;
  for (let i = 1; i < level; i++) total += i * 300;
  return total;
};