lucide.createIcons()

const mensagem = "Seu espaço para aprender, organizar ideias e acompanhar sua evolução."

let i = 0;

function escrever() {
    if (i < mensagem.length) {
        document.getElementById("typewriter").textContent += mensagem.charAt(i);
        i++;

        setTimeout(escrever, 50);
    }
}

escrever();