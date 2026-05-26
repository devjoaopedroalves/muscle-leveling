export interface Exercise {
  id: string;
  name: string;
  muscleGroup: string;
  isCompound: boolean;
  instructions: string;
}

export const exerciseLibrary: Exercise[] = [
  // PEITORAL
  { id: '1', name: 'Supino Reto (Barra)', muscleGroup: 'Peito', isCompound: true, instructions: 'Deite-se no banco, desça a barra até o peito e empurre.' },
  { id: '2', name: 'Supino Inclinado (Halteres)', muscleGroup: 'Peito', isCompound: true, instructions: 'Foco na parte superior do peito.' },
  { id: '3', name: 'Crucifixo Máquina', muscleGroup: 'Peito', isCompound: false, instructions: 'Abertura de braços com foco no isolamento.' },
  { id: '4', name: 'Flexão de Braços', muscleGroup: 'Peito', isCompound: true, instructions: 'Exercício de peso corporal para peito e tríceps.' },
  { id: '9', name: 'Crossover Polia Alta', muscleGroup: 'Peito', isCompound: false, instructions: 'Cabo cruzado vindo de cima para baixo.' },
  { id: '10', name: 'Supino Declinado', muscleGroup: 'Peito', isCompound: true, instructions: 'Foco na parte inferior do peito.' },

  // COSTAS
  { id: '11', name: 'Puxada Frontal (Pulley)', muscleGroup: 'Costas', isCompound: true, instructions: 'Puxe a barra em direção ao peito.' },
  { id: '12', name: 'Remada Unilateral (Halter)', muscleGroup: 'Costas', isCompound: true, instructions: 'Remada "serrote" focando no latíssimo.' },
  { id: '7', name: 'Remada Curvada (Barra)', muscleGroup: 'Costas', isCompound: true, instructions: 'Incline o tronco e puxe a barra.' },
  { id: '3', name: 'Levantamento Terra', muscleGroup: 'Costas', isCompound: true, instructions: 'Força total da cadeia posterior.' },
  { id: '13', name: 'Barra Fixa', muscleGroup: 'Costas', isCompound: true, instructions: 'Exercício fundamental de peso corporal.' },
  { id: '14', name: 'Remada Baixa (Triângulo)', muscleGroup: 'Costas', isCompound: true, instructions: 'Puxe o triângulo em direção ao umbigo.' },
  { id: '15', name: 'Pulldown com Corda', muscleGroup: 'Costas', isCompound: false, instructions: 'Braços esticados para isolar a dorsal.' },

  // PERNAS
  { id: '19', name: 'Agachamento Livre (Barra)', muscleGroup: 'Pernas', isCompound: true, instructions: 'O rei dos exercícios de perna.' },
  { id: '8', name: 'Leg Press 45', muscleGroup: 'Pernas', isCompound: true, instructions: 'Empurre a plataforma.' },
  { id: '16', name: 'Cadeira Extensora', muscleGroup: 'Pernas', isCompound: false, instructions: 'Isolamento de quadríceps.' },
  { id: '17', name: 'Mesa Flexora', muscleGroup: 'Pernas', isCompound: false, instructions: 'Isolamento de posteriores.' },
  { id: '18', name: 'Afundo com Halteres', muscleGroup: 'Pernas', isCompound: true, instructions: 'Passada estática focando em equilíbrio e força.' },
  { id: '20', name: 'Stiff (Barra)', muscleGroup: 'Pernas', isCompound: true, instructions: 'Posteriores e glúteos com coluna neutra.' },
  { id: '21', name: 'Elevação de Panturrilha em Pé', muscleGroup: 'Pernas', isCompound: false, instructions: 'Foco no gastrocnêmio.' },
  { id: '22', name: 'Cadeira Abdutora', muscleGroup: 'Pernas', isCompound: false, instructions: 'Foco nos glúteos médios.' },

  // OMBROS
  { id: '4', name: 'Desenvolvimento Militar', muscleGroup: 'Ombros', isCompound: true, instructions: 'Empurre a barra acima da cabeça.' },
  { id: '23', name: 'Elevação Lateral', muscleGroup: 'Ombros', isCompound: false, instructions: 'Braços para o lado para largura de ombro.' },
  { id: '24', name: 'Elevação Frontal', muscleGroup: 'Ombros', isCompound: false, instructions: 'Halteres para a frente focando no deltóide anterior.' },
  { id: '25', name: 'Remada Alta (Polia)', muscleGroup: 'Ombros', isCompound: true, instructions: 'Puxe em direção ao queixo.' },
  { id: '26', name: 'Crucifixo Inverso', muscleGroup: 'Ombros', isCompound: false, instructions: 'Foco no deltóide posterior.' },

  // BRAÇOS
  { id: '5', name: 'Rosca Direta (Barra E-Z)', muscleGroup: 'Bíceps', isCompound: false, instructions: 'Flexão de braço clássica.' },
  { id: '27', name: 'Rosca Martelo', muscleGroup: 'Bíceps', isCompound: false, instructions: 'Pegada neutra para braquiorradial.' },
  { id: '28', name: 'Rosca Concentrada', muscleGroup: 'Bíceps', isCompound: false, instructions: 'Isolamento máximo do pico do bíceps.' },
  { id: '6', name: 'Tríceps Pulley (Corda)', muscleGroup: 'Tríceps', isCompound: false, instructions: 'Extensão de cotovelo no cabo.' },
  { id: '29', name: 'Tríceps Testa', muscleGroup: 'Tríceps', isCompound: false, instructions: 'Deitado no banco, desça o peso até a testa.' },
  { id: '30', name: 'Mergulho em Paralelas', muscleGroup: 'Tríceps', isCompound: true, instructions: 'Foco em tríceps e peitoral inferior.' },
  { id: '31', name: 'Rosca Inversa', muscleGroup: 'Antebraço', isCompound: false, instructions: 'Foco nos extensores do antebraço.' },

  // CORE / ABDOMINAIS
  { id: '32', name: 'Abdominal Supra', muscleGroup: 'Abdômen', isCompound: false, instructions: 'Flexão de tronco no solo.' },
  { id: '33', name: 'Elevação de Pernas', muscleGroup: 'Abdômen', isCompound: false, instructions: 'Foco na parte infra do abdômen.' },
  { id: '34', name: 'Prancha Isométrica', muscleGroup: 'Core', isCompound: false, instructions: 'Sustentação estática focando no core.' },
  { id: '35', name: 'Bicycle Crunch', muscleGroup: 'Abdômen', isCompound: false, instructions: 'Abdominal pedalando alternado.' },

  // CARDIO
  { id: '36', name: 'Corrida na Esteira', muscleGroup: 'Cardio', isCompound: true, instructions: 'Caminhada ou corrida constante.' },
  { id: '37', name: 'Bicicleta Ergométrica', muscleGroup: 'Cardio', isCompound: true, instructions: 'Baixo impacto articular.' },
  { id: '38', name: 'Corda (Pular)', muscleGroup: 'Cardio', isCompound: true, instructions: 'Intensidade alta de queima calórica.' }
];
