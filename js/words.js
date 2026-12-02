
const BANCO_PALAVRAS = {
    Animais: `
    cão gato rato pato vaca bode lobo leão tigre zebra
    cobra peixe foca urso panda anta arara águia coruja
    pomba ganso cisne porco cabra burro cavalo onça
    raposa hiena lontra castor coala panda gorila macaco
    abelha mosca pulga grilo barata besouro formiga
    baleia golfinho tubarão polvo lula siri caranguejo
    tartaruga lagarto jacaré camaleão iguana sapo rã
    morcego esquilo hamster coelho veado cervo
    camelo girafa elefante rinoceronte hipopótamo
    avestruz pinguim flamingo tucano papagaio canário
    pardal sabiá rouxinol falcão gavião urubu
    cachorro gatinho cachorrinho passarinho
    `.split(/\s+/),

    Objetos: `
    mesa cadeira sofá cama banco porta janela chave
    livro lápis caneta papel régua tesoura mochila bolsa
    copo prato garfo faca colher panela frigideira
    garrafa pote caixa pacote envelope quadro espelho
    relógio pulseira anel colar brinco cinto boné chapéu
    sapato tênis bota meia camisa calça casaco vestido
    toalha lençol cobertor travesseiro cortina tapete
    escova pente sabonete shampoo secador perfume
    vassoura rodo balde pano esponja aspirador
    televisão rádio câmera celular tablet computador
    teclado mouse monitor impressora controle fone
    cabo carregador bateria pilha tomada interruptor
    martelo serrote chaveiro alicate parafuso prego
    `.split(/\s+/),

    Frutas: `
    uva maçã pera manga melão limão caqui amora
    banana laranja mamão abacaxi morango cereja
    goiaba acerola cacau coco kiwi pêssego damasco
    pitaya jabuticaba framboesa mirtilo ameixa
    maracujá carambola graviola cupuaçu abacate
    tangerina mexerica melancia romã figo
    `.split(/\s+/),

    Comidas: `
    arroz feijão carne peixe frango massa pizza sopa
    bolo torta pudim doce pão queijo leite creme
    milho trigo aveia bacon linguiça presunto salame
    salada tomate batata cenoura cebola alho ervilha
    lasanha nhoque macarrão panqueca omelete pastel
    coxinha quibe esfiha tapioca pamonha cuscuz
    brigadeiro beijinho paçoca cocada churros sorvete
    biscoito bolacha torrada sanduíche hambúrguer
    `.split(/\s+/),

    Paises: `
    Brasil Chile Japão Índia China Egito Haiti Nepal
    Suíça Peru Cuba Gabão Catar Síria Congo Malta
    Sudão Togo Samoa Nauru Palau Benin Laos
    Angola México Canadá França Itália Espanha
    Portugal Alemanha Bélgica Holanda Irlanda Rússia
    Ucrânia Polônia Grécia Turquia Austrália Argentina
    Uruguai Paraguai Bolívia Colômbia Venezuela Equador
    Nigéria Quênia Gana Senegal Marrocos Tunísia
    `.split(/\s+/),

    Tecnologia: `
    código dados rede senha login mouse telas cabos
    placa fonte chip pixel linux macos cache drive
    vídeo áudio banco nuvem site link web app
    HTML CSS JavaScript Python Java PHP Ruby Swift
    código script classe objeto função método array
    lista fila pilha vetor matriz string número
    variável constante retorno evento módulo pacote
    arquivo pasta sistema servidor cliente domínio
    navegador busca robô bot sensor motor memória
    processador memória disco teclado monitor notebook
    desktop celular tablet roteador modem switch
    firewall proxy socket pacote protocolo internet
    conexão acesso usuário perfil conta sessão
    banco tabela coluna linha chave índice consulta
    SQL MySQL SQLite MongoDB PostgreSQL MariaDB
    frontend backend fullstack deploy debug teste
    compilador terminal console código fonte
    algoritmo lógica sintaxe semântica bug erro
    versão git github branch commit merge pull
    docker linux windows android ios macos
    interface design responsivo animação estilo
    framework biblioteca componente template
    `.split(/\s+/),

    Profissoes: `
    médico médica ator atriz juiz juíza chefe
    poeta garçom doutor piloto piloto guia
    cantor cantora pintor pintora autor autora
    chef monja freira soldado vigia mestre
    professor professora aluno aluna dentista
    enfermeiro enfermeira advogado advogada
    engenheiro engenheira arquiteto arquiteta
    programador programadora analista designer
    desenvolvedor desenvolvedora técnico técnica
    eletricista mecânico mecânica pedreiro
    cozinheiro cozinheira padeiro padeira
    jornalista escritor escritora fotógrafo
    fotógrafo veterinário psicólogo psicóloga
    `.split(/\s+/),

    Natureza: `
    floresta planta folha pedra areia chuva vento
    nuvem terra grama selva lago lagoa cachoeira
    raiz tronco mato gelo neve fumaça rocha costa
    praia campo serra montanha vale rio mar oceano
    ilha deserto vulcão bosque árvore flor semente
    raiz galho casca musgo barro lama fogo água
    `.split(/\s+/),

    CorpoHumano: `
    dedo olhos nariz boca dente pelos unhas ombro
    braço perna pulso pescoço costa rim sangue
    ossos peito cabeça cotovelo veias língua
    músculo joelho pulmão coração fígado cérebro
    pele cabelo rosto testa queixo barriga costas
    coluna nervo artéria tendão unha lábio
    `.split(/\s+/),

    Esportes: `
    tênis golfe judô boxe surfe rugby vôlei nadar
    correr skate remo salto passe jogo bola luta
    atleta ponto arena time ringue futebol basquete
    handebol ciclismo corrida natação esgrima
    ginástica maratona escalada patinação hóquei
    `.split(/\s+/),

    Transportes: `
    carro navio moto trem metrô avião barco ônibus
    jato roda motor pneu pista porto carga vagão
    bonde táxi trato trator bicicleta caminhão
    foguete canoa lancha balsa veleiro submarino
    `.split(/\s+/),

    Música: `
    nota ritmo canto piano viola baixo coral
    samba rock jazz ópera flauta trompete solo
    banda disco voz hino violino bateria guitarra
    acorde melodia música canção cantor cantora
    `.split(/\s+/),

    Espaço: `
    astro lunar solar cometa órbita Marte Vênus
    Terra Plutão Saturno estrela galáxia cosmos
    nebulosa Urano Júpiter satélite planeta foguete
    sonda rover meteoro eclipse espaço universo
    `.split(/\s+/),

    Sentimentos: `
    amor amigo amiga feliz medo ódio raiva calma
    paz triste sorte sonho riso choro alívio pavor
    dor honra ciúme afeto grato alegria tristeza
    carinho paixão coragem saudade esperança
    `.split(/\s+/),

    Cores: `
    verde preto branco azul rosa cinza bege lilás
    prata ouro vinho ocre creme rubro anil claro
    escuro vivo pastel amarelo vermelho laranja
    roxo marrom violeta turquesa
    `.split(/\s+/),

    Casa: `
    sala quarto cozinha porta janela mesa sofá
    tapete cama pilha pote prato copo vaso panela
    forno pia ralo telha muro chave pátio teto piso
    jardim garagem corredor banheiro varanda
    `.split(/\s+/),

    Escola: `
    lápis livro papel prova aula turma aluno nota
    quadro giz mestre folha estudo texto conta régua
    cola pasta saber ideia curso sala banco letra
    caderno mochila estojo caneta escola matéria
    `.split(/\s+/),

    TI: `
    código dados rede senha login mouse tela cabo
    placa fonte chip pixel linux macos cache drive
    vídeo áudio banco nuvem site link web app
    HTML CSS JS SQL PHP Java Python Ruby Swift
    script classe objeto função método array
    lista fila pilha vetor matriz string número
    variável constante retorno evento módulo pacote
    arquivo pasta sistema servidor cliente domínio
    navegador busca robô bot sensor motor memória
    processador disco teclado monitor notebook
    desktop celular tablet roteador modem switch
    firewall proxy socket pacote protocolo internet
    conexão acesso usuário perfil conta sessão
    tabela coluna linha chave índice consulta
    MySQL SQLite MongoDB PostgreSQL MariaDB
    frontend backend fullstack deploy debug teste
    compilador terminal console fonte algoritmo
    lógica sintaxe bug erro versão git github
    branch commit merge docker windows android ios
    interface design responsivo animação estilo
    framework biblioteca componente template
    `.split(/\s+/)
};
