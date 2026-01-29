let meows = 0;
let persecond = 0;
let valueclick = 1;
let item = {
    name: ['cozy', 'army', 'nyan'],
    value: [10, 100, 700],
    quantity: [0, 0, 0],
    increase: [0.1, 1, 5]
};

upgrade = {
    name: ['Lasanha', 'Bom Lider', '8ª Cor'],
    value: [100, 1000, 2500],
    increase: [2, 2, 2]
};



function refresh() {
    document.querySelector(".meows>p").innerHTML = `${meows.toFixed(0)} Meows`
    document.querySelector('.second>p').innerHTML = `Por segundo: ${persecond.toFixed(1)}`
}

function clique() {
    meows += valueclick;
    refresh()
};

function compraritem(x) {
    if (meows >= item.value[x]) {
        meows -= item.value[x];
        item.quantity[x] += 1;
        persecond += item.increase[x]
        valueclick += item.increase[x] * 0.50
        item.value[x] *= 1.15
        refresh()
        document.querySelector(`.item-quantity-${x}`).innerHTML = `${item.quantity[x]}`
        document.querySelector(`.item-value-${x}`).innerHTML = item.value[x].toFixed(0)
    }
}

function comprarupgrade(x) {
    if (meows >= upgrade.value[x] && item.quantity[x]) {
        meows -= upgrade.value[x];
        valueclick += ((item.increase[x] * item.quantity[x]) * upgrade.increase[x])
        persecond += (((item.increase[x] * item.quantity[x]) * upgrade.increase[x]) / 2)
        refresh()
        item.increase[x] *= upgrade.increase[x]
        document.querySelector(`.upgrade-${x}`).style.display = 'none'
    }
}

function atualizarMeows() {
    meows += persecond / 10;
    refresh();
    setTimeout(atualizarMeows, 100);
}

atualizarMeows();
