let turn = 'X'
const saida = document.getElementById('saida')

document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', (botao) => {
        press(botao.target.id);
    })
})

function press(id) {
    let btn = document.getElementById(id)

    if (btn.hasChildNodes()) {
        return;
    } else {
        if (turn === 'O') {
            btn.innerHTML = `<span class="material-symbols-outlined">
circle
</span>`
            if (vitoria('circle')) {
                saida.innerHTML = `Jogador O Venceu!`;
                return;
            }
            saida.innerHTML = `Vez de jogador X`
            turn = 'X'
        } else {
            btn.innerHTML = `<span class="material-symbols-outlined">
close
</span>`
            if (vitoria('close')) {
                saida.innerHTML = `Jogador X Venceu!`;
                return;
            }
            saida.innerHTML = `Vez de jogador O`
            turn = 'O'
        }
    }


}

const combinacoes = [['btn1', 'btn2', 'btn3'], ['btn4', 'btn5', 'btn6'], ['btn7', 'btn8', 'btn9'], ['btn1', 'btn4', 'btn7'], ['btn2', 'btn5', 'btn8'], ['btn3', 'btn6', 'btn9'], ['btn1', 'btn5', 'btn9'], ['btn3', 'btn5', 'btn7']]

function vitoria(icon) {
    const casas = [];

    for (let i = 1; i <= 9; i++) {
        casas.push(document.getElementById(`btn${i}`).innerHTML);
    }

    if (
        (casas[0].includes(icon) && casas[1].includes(icon) && casas[2].includes(icon)) ||
        (casas[3].includes(icon) && casas[4].includes(icon) && casas[5].includes(icon)) ||
        (casas[6].includes(icon) && casas[7].includes(icon) && casas[8].includes(icon)) ||
        (casas[0].includes(icon) && casas[3].includes(icon) && casas[6].includes(icon)) ||
        (casas[1].includes(icon) && casas[4].includes(icon) && casas[7].includes(icon)) ||
        (casas[2].includes(icon) && casas[5].includes(icon) && casas[8].includes(icon)) ||
        (casas[0].includes(icon) && casas[4].includes(icon) && casas[8].includes(icon)) ||
        (casas[2].includes(icon) && casas[4].includes(icon) && casas[6].includes(icon))
    ) {
        return true;
    }

    return false;
}

function reiniciar() {
    for (let i = 1; i <= 9; i++) {
        document.getElementById(`btn${i}`).innerHTML = '';
    }

    turn = 'X';
    saida.innerHTML = `Vez de jogador X`;
    return;
}