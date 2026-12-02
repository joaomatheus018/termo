const BANCO_ANIME = {
    "Naruto": [
        ["Naruto Uzumaki", "Masculino", "Loiro", "Ninjutsu", "Time 7"],
        ["Sasuke Uchiha", "Masculino", "Preto", "Sharingan", "Time 7"],
        ["Sakura Haruno", "Feminino", "Rosa", "Força", "Time 7"],
        ["Kakashi Hatake", "Masculino", "Prateado", "Sharingan", "Time 7"],
        ["Hinata Hyuga", "Feminino", "Azul-escuro", "Byakugan", "Clã Hyuga"],
        ["Shikamaru Nara", "Masculino", "Preto", "Estratégia", "Clã Nara"],
        ["Gaara", "Masculino", "Vermelho", "Areia", "Areia"],
        ["Rock Lee", "Masculino", "Preto", "Taijutsu", "Time Guy"],
        ["Itachi Uchiha", "Masculino", "Preto", "Sharingan", "Akatsuki"],
        ["Jiraiya", "Masculino", "Branco", "Ninjutsu", "Sannin"],
        ["Tsunade", "Feminino", "Loiro", "Força", "Sannin"],
        ["Orochimaru", "Masculino", "Preto", "Serpentes", "Sannin"],
        ["Madara Uchiha", "Masculino", "Preto", "Sharingan", "Uchiha"],
        ["Obito Uchiha", "Masculino", "Preto", "Sharingan", "Akatsuki"],
        ["Minato Namikaze", "Masculino", "Loiro", "Hiraishin", "Hokage"],
        ["Killer Bee", "Masculino", "Branco", "Jinchuriki", "Nuvem"],
        ["Neji Hyuga", "Masculino", "Castanho", "Byakugan", "Time Guy"],
        ["Temari", "Feminino", "Loiro", "Vento", "Areia"]
    ],

    "One Piece": [
        ["Monkey D. Luffy", "Masculino", "Preto", "Gomu Gomu", "Chapéus de Palha"],
        ["Roronoa Zoro", "Masculino", "Verde", "Espadachim", "Chapéus de Palha"],
        ["Nami", "Feminino", "Laranja", "Clima", "Chapéus de Palha"],
        ["Usopp", "Masculino", "Preto", "Atirador", "Chapéus de Palha"],
        ["Sanji", "Masculino", "Loiro", "Perna", "Chapéus de Palha"],
        ["Tony Tony Chopper", "Masculino", "Castanho", "Médico", "Chapéus de Palha"],
        ["Nico Robin", "Feminino", "Preto", "Hana Hana", "Chapéus de Palha"],
        ["Franky", "Masculino", "Azul", "Ciborgue", "Chapéus de Palha"],
        ["Brook", "Masculino", "Preto", "Música", "Chapéus de Palha"],
        ["Jinbe", "Masculino", "Preto", "Karate Homem-Peixe", "Chapéus de Palha"],
        ["Shanks", "Masculino", "Vermelho", "Haki", "Ruivos"],
        ["Portgas D. Ace", "Masculino", "Preto", "Mera Mera", "Piratas do Barba Branca"],
        ["Trafalgar Law", "Masculino", "Preto", "Ope Ope", "Heart"],
        ["Boa Hancock", "Feminino", "Preto", "Mero Mero", "Kuja"],
        ["Marshall D. Teach", "Masculino", "Preto", "Yami Yami", "Barba Negra"],
        ["Edward Newgate", "Masculino", "Branco", "Gura Gura", "Barba Branca"]
    ],

    "Dragon Ball": [
        ["Goku", "Masculino", "Preto", "Ki", "Guerreiros Z"],
        ["Vegeta", "Masculino", "Preto", "Ki", "Guerreiros Z"],
        ["Gohan", "Masculino", "Preto", "Ki", "Guerreiros Z"],
        ["Piccolo", "Masculino", "Verde", "Ki", "Guerreiros Z"],
        ["Bulma", "Feminino", "Azul", "Tecnologia", "Terra"],
        ["Trunks", "Masculino", "Roxo", "Ki", "Guerreiros Z"],
        ["Freeza", "Masculino", "Branco e roxo", "Ki", "Exército de Freeza"],
        ["Cell", "Masculino", "Verde", "Ki", "Androides"],
        ["Majin Boo", "Masculino", "Rosa", "Magia", "Majin"],
        ["Kuririn", "Masculino", "Preto", "Ki", "Guerreiros Z"],
        ["Android 18", "Feminino", "Loiro", "Energia infinita", "Androides"],
        ["Beerus", "Masculino", "Roxo", "Ki divino", "Deuses"],
        ["Whis", "Masculino", "Branco", "Ki divino", "Anjos"],
        ["Broly", "Masculino", "Preto", "Ki", "Saiyajins"]
    ],

    "Demon Slayer": [
        ["Tanjiro Kamado", "Masculino", "Preto e vermelho", "Respiração da Água", "Caçadores"],
        ["Nezuko Kamado", "Feminino", "Preto", "Demônio", "Kamado"],
        ["Zenitsu Agatsuma", "Masculino", "Loiro", "Respiração do Trovão", "Caçadores"],
        ["Inosuke Hashibira", "Masculino", "Preto-azulado", "Respiração da Fera", "Caçadores"],
        ["Giyu Tomioka", "Masculino", "Preto", "Respiração da Água", "Hashira"],
        ["Shinobu Kocho", "Feminino", "Roxo", "Veneno", "Hashira"],
        ["Kyojuro Rengoku", "Masculino", "Amarelo e vermelho", "Respiração das Chamas", "Hashira"],
        ["Tengen Uzui", "Masculino", "Branco", "Respiração do Som", "Hashira"],
        ["Mitsuri Kanroji", "Feminino", "Rosa e verde", "Respiração do Amor", "Hashira"],
        ["Muichiro Tokito", "Masculino", "Preto e verde", "Respiração da Névoa", "Hashira"],
        ["Muzan Kibutsuji", "Masculino", "Preto", "Demônio", "Demônios"],
        ["Akaza", "Masculino", "Rosa", "Artes Marciais", "Lua Superior"],
        ["Daki", "Feminino", "Branco", "Obi", "Lua Superior"]
    ],

    "Jujutsu Kaisen": [
        ["Yuji Itadori", "Masculino", "Rosa", "Energia Amaldiçoada", "Escola de Tóquio"],
        ["Megumi Fushiguro", "Masculino", "Preto", "Shikigami", "Escola de Tóquio"],
        ["Nobara Kugisaki", "Feminino", "Laranja", "Ressonância", "Escola de Tóquio"],
        ["Satoru Gojo", "Masculino", "Branco", "Ilimitado", "Professor"],
        ["Yuta Okkotsu", "Masculino", "Preto", "Rika", "Escola de Tóquio"],
        ["Maki Zenin", "Feminino", "Preto", "Armas", "Escola de Tóquio"],
        ["Toge Inumaki", "Masculino", "Branco", "Fala Amaldiçoada", "Escola de Tóquio"],
        ["Panda", "Masculino", "Preto e branco", "Corpo Amaldiçoado", "Escola de Tóquio"],
        ["Kento Nanami", "Masculino", "Loiro", "Proporção", "Feiticeiros"],
        ["Suguru Geto", "Masculino", "Preto", "Manipulação de Espíritos", "Feiticeiros"],
        ["Ryomen Sukuna", "Masculino", "Rosa", "Cortes", "Maldições"],
        ["Mahito", "Masculino", "Azul-acinzentado", "Transfiguração", "Maldições"]
    ],

    "My Hero Academia": [
        ["Izuku Midoriya", "Masculino", "Verde", "One For All", "U.A."],
        ["Katsuki Bakugo", "Masculino", "Loiro", "Explosão", "U.A."],
        ["Shoto Todoroki", "Masculino", "Branco e vermelho", "Gelo e fogo", "U.A."],
        ["Ochaco Uraraka", "Feminino", "Castanho", "Gravidade", "U.A."],
        ["Tenya Iida", "Masculino", "Azul-escuro", "Motor", "U.A."],
        ["Tsuyu Asui", "Feminino", "Verde", "Sapo", "U.A."],
        ["Eijiro Kirishima", "Masculino", "Vermelho", "Endurecimento", "U.A."],
        ["Momo Yaoyorozu", "Feminino", "Preto", "Criação", "U.A."],
        ["All Might", "Masculino", "Loiro", "One For All", "Heróis"],
        ["Shota Aizawa", "Masculino", "Preto", "Apagamento", "U.A."],
        ["Endeavor", "Masculino", "Vermelho", "Fogo", "Heróis"],
        ["Himiko Toga", "Feminino", "Loiro", "Transformação", "Liga dos Vilões"],
        ["Tomura Shigaraki", "Masculino", "Azul-claro", "Decaimento", "Liga dos Vilões"]
    ],

    "Attack on Titan": [
        ["Eren Yeager", "Masculino", "Castanho", "Titã de Ataque", "Exploração"],
        ["Mikasa Ackerman", "Feminino", "Preto", "Combate", "Exploração"],
        ["Armin Arlert", "Masculino", "Loiro", "Estratégia", "Exploração"],
        ["Levi Ackerman", "Masculino", "Preto", "Combate", "Exploração"],
        ["Erwin Smith", "Masculino", "Loiro", "Liderança", "Exploração"],
        ["Hange Zoe", "Feminino", "Castanho", "Pesquisa", "Exploração"],
        ["Reiner Braun", "Masculino", "Loiro", "Titã Blindado", "Guerreiros"],
        ["Annie Leonhart", "Feminino", "Loiro", "Titã Fêmea", "Guerreiros"],
        ["Zeke Yeager", "Masculino", "Loiro", "Titã Bestial", "Guerreiros"],
        ["Sasha Blouse", "Feminino", "Castanho", "Precisão", "Exploração"]
    ],

    "Death Note": [
        ["Light Yagami", "Masculino", "Castanho", "Death Note", "Kira"],
        ["L", "Masculino", "Preto", "Dedução", "Investigação"],
        ["Misa Amane", "Feminino", "Loiro", "Olhos de Shinigami", "Kira"],
        ["Ryuk", "Masculino", "Preto", "Death Note", "Shinigami"],
        ["Near", "Masculino", "Branco", "Dedução", "Investigação"],
        ["Mello", "Masculino", "Loiro", "Estratégia", "Máfia"],
        ["Rem", "Feminino", "Branco", "Death Note", "Shinigami"]
    ],

    "Bleach": [
        ["Ichigo Kurosaki", "Masculino", "Laranja", "Zanpakuto", "Shinigami"],
        ["Rukia Kuchiki", "Feminino", "Preto", "Zanpakuto", "Shinigami"],
        ["Orihime Inoue", "Feminino", "Laranja", "Rejeição", "Humanos"],
        ["Uryu Ishida", "Masculino", "Preto", "Arco Quincy", "Quincy"],
        ["Renji Abarai", "Masculino", "Vermelho", "Zanpakuto", "Shinigami"],
        ["Byakuya Kuchiki", "Masculino", "Preto", "Zanpakuto", "Shinigami"],
        ["Toshiro Hitsugaya", "Masculino", "Branco", "Gelo", "Shinigami"],
        ["Sosuke Aizen", "Masculino", "Castanho", "Hipnose", "Shinigami"],
        ["Yoruichi Shihouin", "Feminino", "Roxo", "Combate", "Shinigami"]
    ],

    "Hunter x Hunter": [
        ["Gon Freecss", "Masculino", "Preto e verde", "Nen", "Caçadores"],
        ["Killua Zoldyck", "Masculino", "Branco", "Eletricidade", "Zoldyck"],
        ["Kurapika", "Masculino", "Loiro", "Correntes", "Kurta"],
        ["Leorio Paradinight", "Masculino", "Preto", "Nen", "Caçadores"],
        ["Hisoka", "Masculino", "Vermelho", "Bungee Gum", "独"],
        ["Chrollo Lucilfer", "Masculino", "Preto", "Roubo de habilidades", "Aranha"],
        ["Meruem", "Masculino", "Verde", "Nen", "Formigas Quimera"],
        ["Biscuit Krueger", "Feminino", "Loiro", "Nen", "Caçadores"]
    ],

    "Pokémon": [
        ["Ash Ketchum", "Masculino", "Preto", "Treinador", "Treinadores"],
        ["Misty", "Feminino", "Laranja", "Água", "Treinadores"],
        ["Brock", "Masculino", "Castanho", "Pedra", "Treinadores"],
        ["Pikachu", "Desconhecido", "Amarelo", "Eletricidade", "Pokémon"],
        ["Charizard", "Desconhecido", "Laranja", "Fogo", "Pokémon"],
        ["Mewtwo", "Desconhecido", "Roxo", "Psíquico", "Pokémon"],
        ["Team Rocket Jessie", "Feminino", "Magenta", "Pokémon", "Equipe Rocket"],
        ["Team Rocket James", "Masculino", "Azul", "Pokémon", "Equipe Rocket"]
    ],

    "Chainsaw Man": [
        ["Denji", "Masculino", "Loiro", "Motosserra", "Caçadores"],
        ["Power", "Feminino", "Loiro", "Sangue", "Caçadores"],
        ["Aki Hayakawa", "Masculino", "Preto", "Contratos", "Caçadores"],
        ["Makima", "Feminino", "Ruivo", "Controle", "Segurança Pública"],
        ["Kobeni Higashiyama", "Feminino", "Castanho", "Desconhecido", "Segurança Pública"],
        ["Reze", "Feminino", "Roxo", "Bomba", "Demônios"]
    ],

    "Spy x Family": [
        ["Loid Forger", "Masculino", "Loiro", "Espionagem", "Família Forger"],
        ["Yor Forger", "Feminino", "Preto", "Assassinato", "Família Forger"],
        ["Anya Forger", "Feminino", "Rosa", "Telepatia", "Família Forger"],
        ["Bond Forger", "Masculino", "Branco", "Precognição", "Família Forger"],
        ["Franky Franklin", "Masculino", "Castanho", "Informação", "W.I.S.E."]
    ],

    "Solo Leveling": [
        ["Sung Jinwoo", "Masculino", "Preto", "Sombras", "Caçadores"],
        ["Cha Hae-In", "Feminino", "Loiro", "Espada", "Caçadores"],
        ["Yoo Jinho", "Masculino", "Castanho", "Adagas", "Caçadores"],
        ["Go Gunhee", "Masculino", "Branco", "Poder mágico", "Associação"],
        ["Igris", "Masculino", "Vermelho", "Espada", "Sombras"],
        ["Beru", "Masculino", "Preto", "Força", "Sombras"]
    ],

    "Fullmetal Alchemist": [
        ["Edward Elric", "Masculino", "Loiro", "Alquimia", "Alquimistas"],
        ["Alphonse Elric", "Masculino", "Desconhecido", "Alquimia", "Alquimistas"],
        ["Roy Mustang", "Masculino", "Preto", "Fogo", "Militares"],
        ["Winry Rockbell", "Feminino", "Loiro", "Mecânica", "Resembool"],
        ["Riza Hawkeye", "Feminino", "Loiro", "Armas", "Militares"],
        ["Scar", "Masculino", "Branco", "Alquimia", "Ishval"]
    ],

    "Tokyo Ghoul": [
        ["Ken Kaneki", "Masculino", "Preto e branco", "Kagune", "Ghouls"],
        ["Touka Kirishima", "Feminino", "Azul-escuro", "Kagune", "Ghouls"],
        ["Rize Kamishiro", "Feminino", "Roxo", "Kagune", "Ghouls"],
        ["Hideyoshi Nagachika", "Masculino", "Loiro", "Investigação", "Humanos"],
        ["Juuzou Suzuya", "Masculino", "Branco", "Combate", "Investigadores"]
    ],

    "Black Clover": [
        ["Asta", "Masculino", "Branco", "Anti-magia", "Touros Negros"],
        ["Yuno", "Masculino", "Preto", "Vento", "Alvorecer Dourado"],
        ["Noelle Silva", "Feminino", "Prateado", "Água", "Touros Negros"],
        ["Yami Sukehiro", "Masculino", "Preto", "Escuridão", "Touros Negros"],
        ["Julius Novachrono", "Masculino", "Loiro", "Tempo", "Reino Clover"]
    ]
};

const animeLobby = document.getElementById("anime-lobby");
const animePartida = document.getElementById("anime-partida");
const animeListaSeries = document.getElementById("anime-lista-series");
const animePalpite = document.getElementById("anime-palpite");
const animeSugestoes = document.getElementById("anime-sugestoes");
const animeTentativas = document.getElementById("anime-tentativas");
const animeMensagem = document.getElementById("anime-mensagem");
const animeResultado = document.getElementById("anime-resultado");

let animeSelecionado = "";
let personagemSecreto = null;
let animeTentativasFeitas = [];
let animePartidaEncerrada = false;

function normalizarAnime(texto) {
    return texto
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .trim();
}

function embaralharAnime(lista) {
    return [...lista].sort(() => Math.random() - 0.5);
}

function criarLobbyAnime() {
    animeListaSeries.innerHTML = "";

    const series = Object.entries(BANCO_ANIME);

    document.getElementById("anime-total-series").textContent =
        `${series.length} animes`;

    series.forEach(([nome, personagens]) => {
        const card = document.createElement("button");
        card.className = "anime-card-serie";
        card.type = "button";
        card.innerHTML = `
            <span class="anime-card-icone">🎌</span>
            <span class="anime-card-nome">${nome}</span>
            <span class="anime-card-info">${personagens.length} personagens</span>
            <span class="anime-card-acao">Jogar agora →</span>
        `;

        card.addEventListener("click", () => iniciarAnimePartida(nome));
        animeListaSeries.appendChild(card);
    });
}

function mostrarLobbyAnime() {
    animeLobby.style.display = "block";
    animePartida.style.display = "none";
    animeSelecionado = "";
    personagemSecreto = null;
    animeResultado.style.display = "none";
    criarLobbyAnime();
}

function iniciarAnimePartida(nomeAnime) {
    animeSelecionado = nomeAnime;
    animeTentativasFeitas = [];
    animePartidaEncerrada = false;

    const personagens = BANCO_ANIME[nomeAnime];
    personagemSecreto = personagens[Math.floor(Math.random() * personagens.length)];

    animeLobby.style.display = "none";
    animePartida.style.display = "block";
    animeResultado.style.display = "none";

    document.getElementById("anime-nome-serie").textContent = nomeAnime;
    animeTentativas.innerHTML = "";
    animePalpite.value = "";
    animeMensagem.textContent = "";
    animeSugestoes.innerHTML = "";
    animePalpite.disabled = false;
    document.getElementById("anime-enviar").disabled = false;

    animePalpite.focus();
}

function compararAtributoAnime(valorPalpite, valorSecreto) {
    const palpite = normalizarAnime(valorPalpite);
    const secreto = normalizarAnime(valorSecreto);

    if (palpite === secreto) return "certa";
    if (palpite.includes(secreto) || secreto.includes(palpite)) return "parcial";
    return "errada";
}

function criarCelulaAnime(valor, classe) {
    const td = document.createElement("td");
    td.textContent = valor;
    td.className = classe;
    return td;
}

function enviarPalpiteAnime(nome = animePalpite.value) {
    if (animePartidaEncerrada) return;

    const nomeNormalizado = normalizarAnime(nome);
    if (!nomeNormalizado) {
        animeMensagem.textContent = "Digite o nome de um personagem.";
        return;
    }

    const personagens = BANCO_ANIME[animeSelecionado];
    const personagem = personagens.find(
        p => normalizarAnime(p[0]) === nomeNormalizado
    );

    if (!personagem) {
        animeMensagem.textContent = "Esse personagem não está no banco deste anime.";
        return;
    }

    if (animeTentativasFeitas.some(p => normalizarAnime(p[0]) === nomeNormalizado)) {
        animeMensagem.textContent = "Você já tentou esse personagem.";
        return;
    }

    animeTentativasFeitas.push(personagem);
    animeMensagem.textContent = "";

    const linha = document.createElement("tr");

    personagem.forEach((valor, indice) => {
        if (indice === 0) {
            linha.appendChild(criarCelulaAnime(
                valor,
                normalizarAnime(valor) === normalizarAnime(personagemSecreto[0])
                    ? "certa"
                    : "errada"
            ));
        } else {
            linha.appendChild(criarCelulaAnime(
                valor,
                compararAtributoAnime(valor, personagemSecreto[indice])
            ));
        }
    });

    animeTentativas.prepend(linha);
    animePalpite.value = "";
    animeSugestoes.innerHTML = "";

    if (normalizarAnime(personagem[0]) === normalizarAnime(personagemSecreto[0])) {
        encerrarAnimePartida(true);
    }
}

function encerrarAnimePartida venceu) {
    animePartidaEncerrada = true;
    animePalpite.disabled = true;
    document.getElementById("anime-enviar").disabled = true;
    animeResultado.style.display = "block";

    document.getElementById("anime-resultado-titulo").textContent =
        venceu ? "Você acertou! 🎉" : "Personagem revelado";

    document.getElementById("anime-resultado-texto").textContent =
        `O personagem era ${personagemSecreto[0]}, de ${animeSelecionado}.`;
}

function mostrarSugestoesAnime() {
    animeSugestoes.innerHTML = "";

    if (!animeSelecionado || animePartidaEncerrada) return;

    const texto = normalizarAnime(animePalpite.value);
    if (texto.length < 1) return;

    const tentados = new Set(
        animeTentativasFeitas.map(p => normalizarAnime(p[0]))
    );

    const encontrados = BANCO_ANIME[animeSelecionado]
        .filter(p =>
            normalizarAnime(p[0]).includes(texto) &&
            !tentados.has(normalizarAnime(p[0]))
        )
        .slice(0, 8);

    encontrados.forEach(personagem => {
        const opcao = document.createElement("button");
        opcao.type = "button";
        opcao.className = "anime-sugestao";
        opcao.textContent = personagem[0];
        opcao.addEventListener("click", () => enviarPalpiteAnime(personagem[0]));
        animeSugestoes.appendChild(opcao);
    });
}

document.getElementById("anime-enviar").addEventListener("click", () => {
    enviarPalpiteAnime();
});

animePalpite.addEventListener("input", mostrarSugestoesAnime);

animePalpite.addEventListener("keydown", event => {
    if (event.key === "Enter") {
        event.preventDefault();
        enviarPalpiteAnime();
    }
});

document.getElementById("anime-voltar-series").addEventListener("click", mostrarLobbyAnime);
document.getElementById("anime-voltar-lobby").addEventListener("click", () => {
    mostrarTela(telaMenu);
});
document.getElementById("anime-jogar-novamente").addEventListener("click", () => {
    iniciarAnimePartida(animeSelecionado);
});
document.getElementById("anime-voltar-lobby-resultado").addEventListener("click", mostrarLobbyAnime);

/* Função chamada pelo menu principal */
function abrirAnime() {
    mostrarLobbyAnime();
    mostrarTela(telaAnime);
}

criarLobbyAnime();