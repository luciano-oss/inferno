document.addEventListener('DOMContentLoaded', () => {
    const audio = document.getElementById('bg-audio');
    
    // Tenta tocar a música automaticamente (navegadores podem bloquear)
    console.log("Sistema carregado. Trilha: Year Zero - Ghost");

    // Adiciona efeito de 'tremer' ao título quando a música toca
    audio.onplay = () => {
        document.querySelector('h1').classList.add('shake');
    };
});

// Efeito simples de console
console.log("%c INTERVENÇÃO ATIVADA ", "background: red; color: white; font-size: 20px;");
