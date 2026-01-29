const saida = document.getElementById('saida')

function jogar(id) {

    /* Player */
    const player = document.getElementById('player').querySelector('img')

    if (id == 'pedra') {
        /* Player Pedra */


        player.src = "imgs/pedra.png"
        player.style.transform = "rotate(40deg)";
    } else if (id == 'papel') {
        /* Player Papel */


        player.src = "imgs/papel.png"
        player.style.transform = "scaleX(-1) rotate(240deg)"
    } else {
        /* Player Tesoura    */


        player.src = "imgs/tesoura.png"
        player.style.transform = "scaleX(-1) rotate(0deg)"
    }

    let adversario = Math.floor(Math.random() * 3)

    if (adversario == 0) {
        adversario = String('pedra')
    } else if (adversario == 1) {
        adversario = String('papel')
    } else {
        adversario = String('tesoura')
    }

    const img = document.getElementById('adversario').querySelector(`img`)

    if (adversario == 'pedra') {
        /* Adversário Pedra */


        img.src = "imgs/pedra.png"
        img.style.transform = "scaleX(-1) rotate(40deg)"
    } else if (adversario == 'papel') {
        /* Adversário Papel */


        img.src = "imgs/papel.png"
        img.style.transform = "rotate(240deg)"
    } else {
        /* Adversário Tesoura */


        img.src = "imgs/tesoura.png"
        img.style.transform = "rotate(0deg)"
    }


    animation()


    function animation() {
        img.style.transform += "translateY(-30px)"
        player.style.transform += "translateY(-30px)"

        img.style.transform += "translateY(-30px)"
        player.style.transform += "translateY(-30px)"


            /* Condições de vitória */

    if (id == "pedra" && adversario == "pedra" || id == "papel" && adversario == "papel" || id == "tesoura" && adversario == "tesoura") {

        saida.innerHTML = `EMPATE!`
    } else if (id == "pedra" && adversario == "papel" || id == "papel" && adversario == "tesoura" || id == "tesoura" && adversario == "pedra") {

        saida.innerHTML = `Você Perdeu!`
    } else {

        saida.innerHTML = `Você Ganhou!`
    }

    }

}
