const palavras = [
    "sol", "lua", "estrela", "nuvem", "chuva", "vento", "mar", "rio", "lago", "montanha",
    "floresta", "campo", "praia", "areia", "pedra", "fogo", "céu", "terra", "flor", "árvore",
    "pássaro", "peixe", "animal", "casa", "janela", "porta", "teto", "chão", "parede", "livro",
    "caderno", "caneta", "lápis", "papel", "mesa", "cadeira", "sofá", "cama", "travesseiro", "cobertor",
    "carro", "bicicleta", "ônibus", "trem", "avião", "barco", "estrada", "caminho", "cidade", "vilarejo",
    "tempo", "dia", "noite", "manhã", "tarde", "sol", "lua", "estrela", "nuvem", "chuva",
    "vento", "neve", "gelo", "calor", "frio", "som", "música", "silêncio", "riso", "choro",
    "amor", "amigo", "família", "vida", "sonho", "esperança", "alegria", "tristeza", "paz", "guerra",
    "luz", "sombra", "cor", "azul", "vermelho", "verde", "amarelo", "branco", "preto", "cinza",
    "pintura", "desenho", "arte", "história", "viagem", "aventura", "mapa", "bússola", "destino", "caminho",
    "jogo", "bola", "dado", "carta", "tabuleiro", "brincadeira", "criança", "adulto", "velho", "jovem",
    "comida", "fruta", "maçã", "banana", "laranja", "uva", "manga", "melancia", "pão", "queijo",
    "leite", "água", "suco", "café", "chá", "doce", "salgado", "sopa", "salada", "arroz",
    "feijão", "carne", "peixe", "ovo", "macarrão", "molho", "tempero", "sal", "açúcar", "mel",
    "roupa", "camisa", "calça", "sapato", "meia", "chapéu", "casaco", "luva", "cachecol", "cinto",
    "relógio", "pulseira", "anel", "brinco", "colar", "bolsa", "mochila", "óculos", "lente", "espelho",
    "sol", "lua", "estrela", "nuvem", "chuva", "vento", "mar", "rio", "lago", "montanha",
    "floresta", "campo", "praia", "areia", "pedra", "fogo", "céu", "terra", "flor", "árvore",
    "pássaro", "peixe", "animal", "casa", "janela", "porta", "teto", "chão", "parede", "livro",
    "caderno", "caneta", "lápis", "papel", "mesa", "cadeira", "sofá", "cama", "travesseiro", "cobertor",
    "carro", "bicicleta", "ônibus", "trem", "avião", "barco", "estrada", "caminho", "cidade", "vilarejo",
    "tempo", "dia", "noite", "manhã", "tarde"
];

let dado
let palavra_escolhida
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
        event.preventDefault()
        let letra = elemento.textContent.trim()
        let input = document.querySelector(`input#${letra}`)
        let label = document.querySelector(`${letra.toUpperCase()}`)
        if (input) {
            input.checked = true
            input.disabled = true
        }

        for (let i = 0; i < palavra_escolhida.length; i++) {
            console.log(i)
            if (letra.toLowerCase() == palavra_escolhida[i].toLowerCase()) {
                document.querySelectorAll(`.caixa${palavra_escolhida[i]}`).forEach(element => {
                    element.textContent = letra
                })
            }
        }

        if (palavra_escolhida.toLowerCase().includes(letra.toLowerCase())) {
            return;
        } else {
            if (x < 7) {
                document.querySelector('img').src = `imgs/forca/forca${x}.png`
                x++
            }
        }

        if (x > 6) {
            document.querySelector('.vitoria').innerHTML = `Você perdeu! <br> a palavra era ${palavra_escolhida}`
            document.querySelectorAll(`label.tecla`).forEach(elemento => {
                let letra = elemento.textContent.trim()
                let input = document.querySelector(`input#${letra}`)
                input.checked = true
                input.disabled = true
            })
        }

        let checagem = false
        for (let l of document.querySelectorAll('.caixa')) {
            if (l.textContent === "") {
                checagem = false
            } else {
                checagem = true
            }


        }


    })
});

