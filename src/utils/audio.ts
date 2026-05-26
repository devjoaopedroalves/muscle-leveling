// Coloque os arquivos mp3 na pasta /public
const sounds = {
    levelUp: new Audio('/sounds/levelup.mp3'),
    pr: new Audio('/sounds/pr-gong.mp3'),
    restOver: new Audio('/sounds/beep.mp3'),
    click: new Audio('/sounds/ui-click.mp3')
};

export const playSound = (type: keyof typeof sounds) => {
    // Checar se o usuário ativou o som (pegar do user_settings)
    const isMuted = localStorage.getItem('isMuted') === 'true';
    if (isMuted) return;

    sounds[type].currentTime = 0; // Reseta o som caso seja clicado rápido
    sounds[type].play().catch(e => console.log("Áudio bloqueado pelo navegador", e));
};