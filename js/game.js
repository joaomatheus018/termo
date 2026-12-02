let palavraSecreta = "";
let temaSelecionado = "Aleatório";
let linhaAtual = 0;
let colunaAtual = 0;
let jogoEncerrado = false;
let enviandoTentativa = false;
let tamanhoPalavra = 5;

let tentativas = [];
let estadosTeclas = {};

const tecladoLinhas = [
    ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"],
    ["A", "S", "D", "F", "G", "H", "J", "K", "L"],
    ["ENTER", "Z", "X", "C", "Ç", "V", "B", "N", "M", "⌫"]
];

const tabuleiro = document.getElementById("tabuleiro");
const teclado = document.getElementById("teclado");
const mensagem = document.getElementById("mensagem");

function iniciarPartida(tema = "Aleatório") {
    temaSelecionado = tema;
    palavraSecreta = escolherPalavra(tema);

    tamanhoPalavra = palavraSecreta.length;

    linhaAtual = 0;
    colunaAtual = 0;
    jogoEncerrado = false;
    enviandoTentativa = false;

    tentativas = Array.from(
        { length: 6 },
        () => Array(tamanhoPalavra).fill("")
    );

    estadosTeclas = {};

    document.getElementById("tema-atual").textContent =
        tema === "Aleatório" ? "Aleatório" : tema;

    mensagem.textContent =
        `Descubra a palavra de ${tamanhoPalavra} letras.`;

    document.getElementById("resultado").classList.add("escondido");

    criarTabuleiro();
    criarTeclado();
    atualizarTabuleiro();
}

function criarTabuleiro() {
    tabuleiro.innerHTML = "";

    for (let l = 0; l < 6; l++) {
        const linha = document.createElement("div");
        linha.className = "linha";

        linha.style.gridTemplateColumns =
            `repeat(${tamanhoPalavra}, minmax(0, 1fr))`;

        for (let c = 0; c < tamanhoPalavra; c++) {
            const casa = document.createElement("button");

            casa.className = "letra";
            casa.type = "button";

            casa.dataset.linha = l;
            casa.dataset.coluna = c;

            casa.addEventListener("click", () => {
                if (
                    jogoEncerrado ||
                    enviandoTentativa ||
                    l !== linhaAtual
                ) {
                    return;
                }

                colunaAtual = c;
                atualizarTabuleiro();
            });

            linha.appendChild(casa);
        }

        tabuleiro.appendChild(linha);
    }
}

function criarTeclado() {
    teclado.innerHTML = "";

    tecladoLinhas.forEach(letras => {
        const linha = document.createElement("div");
        linha.className = "teclado-linha";

        letras.forEach(letra => {
            const tecla = document.createElement("button");

            tecla.className = "tecla";

            if (letra === "ENTER" || letra === "⌫") {
                tecla.classList.add("especial");
            }

            tecla.textContent = letra;
            tecla.type = "button";

            tecla.addEventListener("click", () => {
                pressionarTecla(letra);
            });

            linha.appendChild(tecla);
        });

        teclado.appendChild(linha);
    });
}

function atualizarTabuleiro() {
    const casas = tabuleiro.querySelectorAll(".letra");

    casas.forEach(casa => {
        const l = Number(casa.dataset.linha);
        const c = Number(casa.dataset.coluna);

        casa.textContent = tentativas[l][c];

        casa.classList.toggle(
            "preenchida",
            tentativas[l][c] !== ""
        );

        casa.classList.toggle(
            "selecionada",
            !jogoEncerrado &&
            !enviandoTentativa &&
            l === linhaAtual &&
            c === colunaAtual
        );
    });

    atualizarTeclado();
}

function atualizarTeclado() {
    teclado.querySelectorAll(".tecla").forEach(tecla => {
        const letra = tecla.textContent;

        tecla.classList.remove(
            "correta",
            "presente",
            "ausente"
        );

        if (estadosTeclas[letra]) {
            tecla.classList.add(estadosTeclas[letra]);
        }
    });
}

function pressionarTecla(letra) {
    if (jogoEncerrado || enviandoTentativa) return;

    if (letra === "ENTER") {
        enviarTentativa();
        return;
    }

    if (letra === "⌫") {
        apagarLetra();
        return;
    }

    if (!/^[A-ZÇ]$/.test(letra)) return;

    tentativas[linhaAtual][colunaAtual] = letra;

    if (colunaAtual < tamanhoPalavra - 1) {
        colunaAtual++;
    }

    atualizarTabuleiro();
}

function apagarLetra() {
    if (jogoEncerrado || enviandoTentativa) return;

    if (tentativas[linhaAtual][colunaAtual] !== "") {
        tentativas[linhaAtual][colunaAtual] = "";
    } else if (colunaAtual > 0) {
        colunaAtual--;
        tentativas[linhaAtual][colunaAtual] = "";
    }

    atualizarTabuleiro();
}

function avaliarPalavra(tentativa, resposta) {
    const resultado = Array(tentativa.length).fill("ausente");
    const letrasRestantes = resposta.split("");

    // Letras corretas na posição certa.
    for (let i = 0; i < tentativa.length; i++) {
        if (tentativa[i] === resposta[i]) {
            resultado[i] = "correta";
            letrasRestantes[i] = null;
        }
    }

    // Letras corretas na posição errada.
    for (let i = 0; i < tentativa.length; i++) {
        if (resultado[i] === "correta") continue;

        const indice = letrasRestantes.indexOf(tentativa[i]);

        if (indice !== -1) {
            resultado[i] = "presente";
            letrasRestantes[indice] = null;
        }
    }

    return resultado;
}

async function enviarTentativa() {
    if (jogoEncerrado || enviandoTentativa) return;

    const tentativa = tentativas[linhaAtual].join("");

    if (tentativa.length !== tamanhoPalavra) {
        mensagem.textContent = "Preencha todas as letras!";
        return;
    }

    enviandoTentativa = true;
    mensagem.textContent = "Verificando palavra...";

    atualizarTabuleiro();

    let valida = false;

    try {
        // palavraValida() é assíncrona no themes.js.
        valida = await palavraValida(tentativa);
    } catch (erro) {
        console.error("Erro ao validar a palavra:", erro);
        mensagem.textContent = "Não foi possível verificar a palavra.";
        enviandoTentativa = false;
        atualizarTabuleiro();
        return;
    }

    if (!valida) {
        mensagem.textContent = "Essa palavra não está no dicionário!";
        enviandoTentativa = false;
        atualizarTabuleiro();
        return;
    }

    const resultado = avaliarPalavra(
        tentativa,
        palavraSecreta
    );

    revelarResultado(resultado);

    if (tentativa === palavraSecreta) {
        jogoEncerrado = true;
        enviandoTentativa = false;

        mensagem.textContent =
            "Parabéns! Você descobriu a palavra!";

        atualizarTabuleiro();

        mostrarResultado(
            "Você venceu! 🎉",
            `A palavra era ${palavraSecreta}.`
        );

        return;
    }

    linhaAtual++;
    colunaAtual = 0;

    if (linhaAtual >= 6) {
        jogoEncerrado = true;
        enviandoTentativa = false;

        mensagem.textContent = "Fim de jogo!";

        atualizarTabuleiro();

        mostrarResultado(
            "Não foi dessa vez!",
            `A palavra era ${palavraSecreta}.`
        );

        return;
    }

    enviandoTentativa = false;
    mensagem.textContent = "Tente outra palavra!";

    atualizarTabuleiro();
}

function revelarResultado(resultado) {
    const linha = tabuleiro.children[linhaAtual];

    Array.from(linha.children).forEach((casa, indice) => {
        const estado = resultado[indice];

        casa.classList.add(estado, "revelar");

        const letra = tentativas[linhaAtual][indice];
        const atual = estadosTeclas[letra];

        if (
            !atual ||
            estado === "correta" ||
            (estado === "presente" && atual !== "correta")
        ) {
            estadosTeclas[letra] = estado;
        }

        casa.style.animationDelay = `${indice * 100}ms`;
    });

    atualizarTeclado();
}

function mostrarResultado(titulo, texto) {
    const resultado = document.getElementById("resultado");

    document.getElementById("resultado-titulo").textContent =
        titulo;

    document.getElementById("resultado-texto").textContent =
        texto;

    resultado.classList.remove("escondido");
}

document.addEventListener("keydown", evento => {
    if (
        document.getElementById("tela-jogo")
            .classList.contains("escondido")
    ) {
        return;
    }

    if (evento.key === "Enter") {
        evento.preventDefault();
        pressionarTecla("ENTER");
    } else if (evento.key === "Backspace") {
        evento.preventDefault();
        pressionarTecla("⌫");
    } else if (/^[a-zA-ZçÇ]$/.test(evento.key)) {
        pressionarTecla(evento.key.toUpperCase());
    } else if (
        evento.key === "ArrowLeft" &&
        !jogoEncerrado &&
        !enviandoTentativa
    ) {
        colunaAtual = Math.max(0, colunaAtual - 1);
        atualizarTabuleiro();
    } else if (
        evento.key === "ArrowRight" &&
        !jogoEncerrado &&
        !enviandoTentativa
    ) {
        colunaAtual = Math.min(
            tamanhoPalavra - 1,
            colunaAtual + 1
        );

        atualizarTabuleiro();
    }
});