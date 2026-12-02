const telaMenu = document.getElementById("tela-menu");
const telaJogo = document.getElementById("tela-jogo");
const telaAnime = document.getElementById("tela-anime");
const telaAjuda = document.getElementById("tela-ajuda");

const iconesTemas = {
    Animais: "🐾",
    Objetos: "📦",
    Frutas: "🍎",
    Comidas: "🍕",
    Paises: "🌎",
    Tecnologia: "💻",
    TI: "💻",
    Profissoes: "🧑‍💻",
    Natureza: "🌿",
    CorpoHumano: "🫀",
    Esportes: "🏆",
    Transportes: "🚀",
    Musica: "🎵",
    Espaco: "🌌",
    Sentimentos: "💜",
    Cores: "🎨",
    Casa: "🏠",
    Escola: "📚"
};

function mostrarTela(tela) {
    [telaMenu, telaJogo, telaAnime, telaAjuda].forEach(elemento => {
        elemento.classList.add("escondido");
    });

    tela.classList.remove("escondido");

    window.scrollTo({ top: 0, behavior: "smooth" });
}

function abrirJogo(tema) {
    iniciarPartida(tema);
    mostrarTela(telaJogo);
}

function criarMenuTemas() {
    const listaTemas = document.getElementById("lista-temas");
    listaTemas.innerHTML = "";

    Object.keys(BANCO_PALAVRAS).forEach((tema, indice) => {
        const quantidade = quantidadePalavras(tema);
        const botao = document.createElement("button");

        botao.className = "tema-btn";
        botao.style.animationDelay = `${indice * 35}ms`;

        botao.innerHTML = `
            <span class="tema-icone">${iconesTemas[tema] || "✨"}</span>
            <span class="tema-conteudo">
                <strong>${tema}</strong>
                <small>${quantidade} palavras disponíveis</small>
            </span>
            <span class="tema-seta">›</span>
        `;

        botao.addEventListener("click", () => abrirJogo(tema));
        listaTemas.appendChild(botao);
    });

    document.getElementById("total-palavras").textContent =
        todasAsPalavras().length;

    document.getElementById("total-temas").textContent =
        Object.keys(BANCO_PALAVRAS).length;
}

document.getElementById("modo-aleatorio").addEventListener("click", () => {
    abrirJogo("Aleatório");
});

document.getElementById("modo-anime").addEventListener("click", () => {
    iniciarAnimePartida();
    mostrarTela(telaAnime);
});

document.getElementById("btn-menu").addEventListener("click", () => {
    mostrarTela(telaMenu);
});

document.getElementById("btn-voltar").addEventListener("click", () => {
    mostrarTela(telaMenu);
});

document.getElementById("btn-anime-menu").addEventListener("click", () => {
    mostrarTela(telaMenu);
});

document.getElementById("btn-nova").addEventListener("click", () => {
    iniciarPartida(temaSelecionado);
});

document.getElementById("btn-continuar").addEventListener("click", () => {
    iniciarPartida(temaSelecionado);
});

document.getElementById("btn-ajuda").addEventListener("click", () => {
    mostrarTela(telaAjuda);
});

document.getElementById("btn-ajuda-voltar").addEventListener("click", () => {
    mostrarTela(telaMenu);
});

criarMenuTemas();
mostrarTela(telaMenu);