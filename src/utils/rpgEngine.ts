// utils/rpgEngine.ts

// 1. Modificador Nutricional (Déficit vs Superávit)
export const getNutritionModifier = (goal: 'bulking' | 'cutting' | 'maintenance') => {
    if (goal === 'cutting') return 0.9; // Déficit reduz levemente ganho de XP/Volume
    if (goal === 'bulking') return 1.1; // Superávit dá bônus de recuperação/XP
    return 1.0;
};

// 2. Cálculo de Fadiga
export const calculateFatigue = (totalVolume: number, rpe: number, currentFatigue: number) => {
    // RPE alto (9-10) gera muita fadiga
    const fatigueGenerated = (totalVolume / 1000) * (rpe >= 9 ? 1.5 : 1.0);
    return Math.min(100, currentFatigue + fatigueGenerated);
};

// 3. Distribuição de Atributos Realista
export const calculateAttributeGains = (
    weightDiff: number, // diferença de peso vs treino anterior
    repsDiff: number,   // diferença de reps
    volumeDiff: number  // diferença de volume
) => {
    let gains = { strength: 0, endurance: 0, hypertrophy: 0 };

    if (weightDiff > 0) gains.strength += 2;    // Mais peso = Força
    if (repsDiff > 0) gains.endurance += 2;     // Mais reps = Resistência
    if (volumeDiff > 0) gains.hypertrophy += 2; // Mais volume = Hipertrofia

    return gains;
};

// 4. Detecção de Estagnação
export const checkStagnation = (history: any[], exerciseId: number) => {
    const exHistory = history.filter(h => h.exerciseId === exerciseId).slice(0, 3);
    if (exHistory.length < 3) return false;

    // Se nos últimos 3 treinos o volume/peso foi idêntico ou caiu
    const isStagnated = exHistory.every((h, i, arr) =>
        i === 0 || h.weight <= arr[i - 1].weight
    );

    return isStagnated;
};