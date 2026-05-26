# ⚔️ MUSCLE LEVELING — SISTEMA HUNTER (S-RANK)

Bem-vindo ao **SISTEMA DE NIVELAMENTO MUSCULAR**, uma plataforma fitness de elite inspirada no universo de *Solo Leveling*. Este sistema transforma seus treinos em missões de rank, permitindo que você suba de nível, desbloqueie classes e compita no ranking global de caçadores.

![Project Preview](https://raw.githubusercontent.com/username/project/main/preview.png) *(Imagem Ilustrativa)*

## 🚀 FUNCIONALIDADES CHAVE

### 🏆 RANKING GLOBAL DE CAÇADORES
- Leaderboard em tempo real sincronizado via **Supabase**.
- Visualização de nível, XP total e status dos melhores caçadores da plataforma.
- Destaque especial para o Top 3 (Elite Hunters).

### 📜 PLANILHAS DE TREINO (Dungeons)
- Fichas estruturadas para todos os níveis de experiência:
  - **Rank E/D (Iniciante)**: Fundação e técnica.
  - **Rank C/B (Intermediário)**: Volume e hipertrofia.
  - **Rank A/S (Avançado)**: Intensidade e força bruta.

### 🛡️ SISTEMA DE CLASSES
- Escolha sua especialidade: **Guerreiro, Assassino, Tanque, Mago ou Curandeiro**.
- Cada classe orienta seu estilo de treino e evolução de atributos.

### 🖥️ HUD "DEEP VOID" (UI/UX)
- Interface militar/tech com efeitos de **Scanlines CRT, Glitch e Neon**.
- Sidebar de navegação imersiva e responsiva.
- Badges de Rank dinâmicos que evoluem com seu progresso.

## 🛠️ TECNOLOGIAS UTILIZADAS

| Core | State & Storage | Backend |
| :--- | :--- | :--- |
| **Vite** (Build Tool) | **Zustand** (Store) | **Supabase** (Auth/DB) |
| **React** (Framework) | **Local Storage** (Offline-first) | **PostgreSQL** (RLS) |
| **Vanilla CSS** (HUD Effects) | **Lucide-React** (Icons) | **JWT** (Security) |

## ⚙️ CONFIGURAÇÃO DO SISTEMA

### 1. Clonar e Instalar
```bash
git clone https://github.com/seu-usuario/muscle-leveling.git
cd muscle-leveling
npm install
```

### 2. Variáveis de Ambiente
Crie um arquivo `.env` na raiz:
```env
VITE_SUPABASE_URL=sua_url_aqui
VITE_SUPABASE_ANON_KEY=sua_chave_anon_aqui
```

### 3. Rodar em Desenvolvimento
```bash
npm run dev
```

## 📊 ARQUITETURA DE DADOS (SUPABASE)

O sistema utiliza as seguintes tabelas principais:
- `profiles`: Armazena XP, Nível, Classe e Metadados do caçador.
- `auth.users`: Gerenciado pelo Supabase Auth.

---

**"ERIGIR-SE"** — O sistema está ativo. Comece seu despertar agora.
