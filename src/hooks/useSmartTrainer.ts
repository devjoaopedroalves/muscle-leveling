// hooks/useSmartTrainer.ts
import { usePlayerStore, useAppStore } from '../store/usePlayerStore';

export const useSmartTrainer = () => {
    const { fatigue } = usePlayerStore();
    const { streak } = useAppStore();

    const getSystemMessage = () => {
        if (fatigue > 80) return "⚠️ ALERTA DO SISTEMA: Fadiga crítica detectada. Risco de lesão. Sugestão: Faça um Deload ou dia de descanso.";
        if (streak > 5) return "🔥 BUFF ATIVADO: Consistência inabalável. +5% Bônus de XP hoje.";
        return "✅ SISTEMA PRONTO: Prossiga com o treinamento diário.";
    };

    const analyzeExercise = (currentWeight: number, lastWeight: number) => {
        if (currentWeight > lastWeight) return "Força aumentando. Continue a sobrecarga.";
        if (currentWeight === lastWeight) return "Tente fazer 1 repetição a mais para quebrar a estagnação.";
        return "Carga reduzida. Foco na cadência e técnica perfeita.";
    };

    return { getSystemMessage, analyzeExercise };
};