const heroisDragoes = [
    {
        nome: "Igneel (Rei dos Dragões de Fogo)",
        xp: 9500,
        imagemUrl: "./assets/Igneel.png"
    },
    {
        nome: "Grandeeney (Dragão do Céu)",
        xp: 7500,
        imagemUrl: "./assets/Grandeeney.png"
    },
    {
        nome: "Metalicana (Dragão de Ferro)",
        xp: 8200,
        imagemUrl: "./assets/Metalicana.png"
    },
    {
        nome: "Acnologia (O Dragão Negro)",
        xp: 12000,
        imagemUrl: "./assets/Acnologia.png"
    },
    {
        nome: "Weisslogia (O Dragão Branco)",
        xp: 5500,
        imagemUrl: "./assets/Weisslogia.png"
    },
    {
        nome: "Skiadrum (O Dragão das Sombras)",
        xp: 6800,
        imagemUrl: "./assets/Skiadrum.png"
    },
    {
        nome: "Zirconis (O Dragão de Jade)",
        xp: 1500,
        imagemUrl: "./assets/Zirconis.png"
    },
    {
        nome: "Filhote de Dragão (Iniciante)",
        xp: 800,
        imagemUrl: "./assets/FilhotedeDragao.png"
    }
];


let indiceHeroiAtual = 0;

const elementoImagem = document.getElementById("dragon-image");
const elementoResultado = document.getElementById("resultado");

function classificarNivel(xp) {
    let nivel = "";

    if (xp < 1000) {
        nivel = "Ferro";
    } else if (xp >= 1001 && xp <= 2000) {
        nivel = "Bronze";
    } else if (xp >= 2001 && xp <= 5000) {
        nivel = "Prata";
    } else if (xp >= 5001 && xp <= 7000) {
        nivel = "Ouro";
    } else if (xp >= 7001 && xp <= 8000) {
        nivel = "Platina";
    } else if (xp >= 8001 && xp <= 9000) {
        nivel = "Ascendente";
    } else if (xp >= 9001 && xp <= 10000) {
        nivel = "Imortal";
    } else {
        nivel = "Radiante";
    }

    return nivel;
}


function atualizarHeroi() {

    const heroi = heroisDragoes[indiceHeroiAtual];

    const nome = heroi.nome;
    const xp = heroi.xp;

    const nivel = classificarNivel(xp);

    elementoImagem.src = heroi.imagemUrl;
    elementoImagem.alt = `Imagem de ${nome}`;

    elementoResultado.innerHTML = `O Herói de nome <strong>${nome}</strong> (XP: ${xp})<br>está no nível de <strong>${nivel}</strong>`;
}


elementoImagem.addEventListener("click", () => {

    indiceHeroiAtual++; 

    if (indiceHeroiAtual >= heroisDragoes.length) {
        indiceHeroiAtual = 0;
    }


    atualizarHeroi();
});


atualizarHeroi();