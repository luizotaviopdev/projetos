charset="UTF-8"

const palavras = [
"sol", "lua", "estrela", "nuvem", "chuva", "vento", "mar", "rio", "lago", "montanha",
"floresta", "campo", "praia", "areia", "pedra", "fogo", "ceu", "terra", "flor", "arvore",
"passaro", "peixe", "animal", "casa", "janela", "porta", "teto", "chao", "parede", "livro",
"caderno", "caneta", "lapis", "papel", "mesa", "cadeira", "sofa", "cama", "travesseiro", "cobertor",
"carro", "bicicleta", "onibus", "trem", "aviao", "barco", "estrada", "caminho", "cidade", "vilarejo",
"tempo", "dia", "noite", "manha", "tarde", "neve", "gelo", "calor", "frio", "som",
"musica", "silencio", "riso", "choro", "amor", "amigo", "familia", "vida", "sonho", "esperanca",
"alegria", "tristeza", "paz", "guerra", "luz", "sombra", "cor", "azul", "vermelho", "verde",
"amarelo", "branco", "preto", "cinza", "pintura", "desenho", "arte", "historia", "viagem", "aventura",
"mapa", "buscola", "destino", "jogo", "bola", "dado", "carta", "tabuleiro", "brincadeira", "crianca",
"adulto", "velho", "jovem", "comida", "fruta", "maca", "banana", "laranja", "uva",
"manga", "melancia", "pao", "queijo", "leite", "agua", "suco", "cha", "doce", "salgado",
"sopa", "salada", "arroz", "feijao", "carne", "ovo", "macarrao", "molho", "tempero", "sal",
"acucar", "mel", "roupa", "camisa", "calca", "sapato", "meia", "chapeu", "casaco",
"luva", "cachecol", "cinto", "relogio", "pulseira", "anel", "brinco", "colar", "bolsa", "mochila",
"oculos", "lente", "espelho", "teclado", "mouse", "monitor", "computador", "fone", "celular",
"tablet", "internet", "rede", "programa", "aplicativo", "software", "hardware", "codigo", "linguagem", "site",
"pagina", "blog", "video", "audio", "foto", "camera", "palavra", "frase",
"letra", "numero", "conta", "matematica", "geometria", "figura", "escola", "professor", "aluno",
"aula", "curso", "quadro", "sala", "cozinha", "banheiro", "quarto", "corredor",
"prato", "garfo", "faca", "colher", "copo", "panela", "fogao", "geladeira", "forno", "tapete",
"cortina", "abajur", "tecido", "madeira", "metal", "plastico", "vidro", "papel", "pintura", "desenho",
"musico", "cantor", "ator", "atriz", "danca", "teatro", "cinema", "filme", "documentario", "serie",
"jardim", "parque", "praia", "floresta", "trilha", "montanha", "valle", "ilha", "deserto", "rio",
"estreito", "oceano", "lagoa", "cachoeira", "ponte", "tunnel", "estrada", "avenida", "rua", "travessa"
];

let dado
let palavra_escolhida
let palavra = ""
const resposta = document.querySelector(".resposta")
let x = 1

function restart() {
    dado = parseInt(Math.random() * palavras.length)
    palavra_escolhida = palavras[dado]

    let transition = document.body.offsetWidth;
    resposta.style.transform = `translateX(-${transition}px)`;

    setTimeout(() => {
        document.querySelector('.entrada').textContent = ""
        resposta.style.transform = `translateX(${transition * 2}px)`;
    }, 400);


    /* REMOVE/ADICIONA RESPOSTAS */
    setTimeout(() => {

        for (let i = 0; i < palavra_escolhida.length; i++) {
            let div = document.createElement("div")
            div.className = `caixa caixa${palavra_escolhida[i]}`
            document.querySelector('.entrada').appendChild(div)
            document.querySelector('img').src = `imgs/forca/forca0.png`
            document.querySelector('.vitoria').innerHTML = ""
            x = 1
            resposta.style.transform = 'translateX(0px)'

            document.querySelectorAll(`label.tecla`).forEach(elemento => {
                let letra = elemento.textContent.trim()
                let input = document.querySelector(`input#${letra}`)
                input.checked = false
                input.disabled = false
            })
        }
    }, 640);

}

restart();

/* CLICK/ACERTO */
document.querySelectorAll(`label.tecla`).forEach(elemento => {
    elemento.addEventListener('click', (event) => {
        event.preventDefault();
        let letra = elemento.textContent.trim()
        let input = document.querySelector(`input#${letra}`)
        let label = document.querySelector(`${letra.toUpperCase()}`)
        if (input) {
            input.checked = true
            input.disabled = true
        }

        for (let i = 0; i < palavra_escolhida.length; i++) {
            if (letra.toLowerCase() == palavra_escolhida[i].toLowerCase()) {
                document.querySelectorAll(`.caixa${palavra_escolhida[i]}`).forEach(element => {
                    element.textContent = palavra_escolhida[i]
                })
            }
        }

        if (palavra_escolhida.toLowerCase().includes(letra.toLowerCase())) {

        } else {
            if (x < 7) {
                document.querySelector('img').src = `imgs/forca/forca${x}.png`
                x++
            }
        }

        if (x > 6) {
            document.querySelector('.vitoria').innerHTML = `Você perdeu! a palavra era ${palavra_escolhida.toUpperCase()}`
            document.querySelectorAll(`label.tecla`).forEach(elemento => {
                let letra = elemento.textContent.trim()
                let input = document.querySelector(`input#${letra}`)
                input.checked = true
                input.disabled = true
            })
        }

        console.log(input, input.disabled)

        palavra = ""

        document.querySelectorAll(".caixa").forEach(element => {
            palavra += element.textContent.trim()
        })

        if (palavra === palavra_escolhida) {
            document.querySelector('.vitoria').innerHTML = `Você acertou! Parabéns!`
            input.checked = true
            input.disabled = true
        }

    })
});

