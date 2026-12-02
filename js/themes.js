const TAMANHO_MINIMO = 3;
const TAMANHO_MAXIMO = 5;

// Normaliza acentos, mas preserva o Ç como letra diferente de C.
function normalizarPalavra(palavra) {
    return String(palavra)
        .toUpperCase()
        .normalize("NFD")
        .replace(/[\u0300-\u0306\u0308-\u036F]/g, "")
        .normalize("NFC")
        .replace(/[^A-ZÇ]/g, "");
}

// Palavras extras para o jogo continuar funcionando caso o arquivo
// externo não seja encontrado.
const PALAVRAS_ACEITAS = `
MARCA MARCO CASAS CASA CASAR CASOS
GATOS GATO GATA MOUSE MOURO MUNDO
LIVRO LIVRE LIVRA PORTA POSTO PONTO
MESA MESAS BOLA BOLO BOLAS CARRO
BANCO BANDA BANDO DADOS DEDOS REDE
REDES TELA TELAS TECLA TECLAS SENHA
SENHAS LOGIN LOGAR CODAR LINUX HTML
CSS JAVA PYTHON PHP RUBY ARRAY CLASSE
OBJETO FUNCAO LOOP DEBUG SCRIPT PIXEL
CHIPS PLACA FONTE CABOS DRIVE CACHE
RODAR TESTE BUGS ERROS CODIGO LAPIS
PAPEL CANETA CHAVE CHAVES LIMAO MACAS
PERAS UVAS MANGA MELAO BANANA PATO
GATO RATO LEAO TIGRE URSO LOBO COBRA
SAPO PEIXE PANDA ARARA FOCA VACA BODE
RAPAZ MENOR MAIOR FELIZ AMIGO AMIGA
AMOR MEDO CALMA RAIVA CHUVA VENTO
NUVEM PEDRA AREIA FOLHA FLORA PLANTA
GRAMA TERRA FLORE MAR RIO LAGO PRAIA
CAMPO ROCHA NEVE GELO FOGO AGUA
TAÇA TAÇAS AÇO AÇOS AÇAI AÇOR AÇUDE
CAÇA CAÇAR CAÇAS LAÇO LAÇOS MAÇÃ MAÇAS
MOÇA MOÇAS PEÇA PEÇAS POÇO POÇOS ROÇA ROÇAS
`.split(/\s+/).filter(Boolean);

// Respostas possíveis de um tema.
function palavrasDoTema(tema) {
    const palavras = BANCO_PALAVRAS[tema] || [];

    return [...new Set(
        palavras
            .map(normalizarPalavra)
            .filter(palavra =>
                palavra.length >= TAMANHO_MINIMO &&
                palavra.length <= TAMANHO_MAXIMO
            )
    )];
}

// Todas as respostas disponíveis nos temas.
function todasAsPalavras() {
    return [...new Set(
        Object.keys(BANCO_PALAVRAS).flatMap(palavrasDoTema)
    )];
}

// Conjunto rápido para validar as palavras.
const DICIONARIO_TENTATIVAS = new Set([
    ...todasAsPalavras(),
    ...PALAVRAS_ACEITAS.map(normalizarPalavra)
]);

// Carrega o dicionário externo.
// O arquivo deve estar em: js/palavras.txt
// Pode conter uma palavra por linha ou palavras separadas por espaços.
const DICIONARIO_PROMESSA = fetch("./js/palavras.txt")
    .then(resposta => {
        if (!resposta.ok) {
            throw new Error("Não foi possível carregar js/palavras.txt");
        }

        return resposta.text();
    })
    .then(conteudo => {
        const palavras = conteudo
            .split(/\s+/)
            .map(normalizarPalavra)
            .filter(palavra =>
                palavra.length >= TAMANHO_MINIMO &&
                palavra.length <= TAMANHO_MAXIMO
            );

        for (const palavra of palavras) {
            DICIONARIO_TENTATIVAS.add(palavra);
        }

        return DICIONARIO_TENTATIVAS;
    })
    .catch(erro => {
        console.warn(
            "Dicionário externo indisponível. Usando apenas as palavras locais.",
            erro
        );

        return DICIONARIO_TENTATIVAS;
    });

// Aguarda o carregamento do dicionário e verifica a palavra.
async function palavraValida(palavra) {
    const normalizada = normalizarPalavra(palavra);

    if (
        normalizada.length < TAMANHO_MINIMO ||
        normalizada.length > TAMANHO_MAXIMO
    ) {
        return false;
    }

    const dicionario = await DICIONARIO_PROMESSA;
    return dicionario.has(normalizada);
}

// Sorteia uma resposta.
function escolherPalavra(tema = "Aleatório") {
    const palavras = tema === "Aleatório"
        ? todasAsPalavras()
        : palavrasDoTema(tema);

    if (!palavras.length) {
        throw new Error("Não existem palavras válidas neste tema.");
    }

    return palavras[Math.floor(Math.random() * palavras.length)];
}

// Quantidade de respostas de cada tema.
function quantidadePalavras(tema) {
    return palavrasDoTema(tema).length;
}