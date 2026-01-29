let count = 1
let slide = document.getElementById('radio1')
let interva = 8000
let intervamenor = 320

setInterval(() => {
    nextimage();
}, interva);

function nextimage() {

    count++
    if (count > 4) {
        count = 1
    }

    document.getElementById('radio' + count).checked = true

    setTimeout(() => {
        document.getElementById(`radio${count}-after`).checked = true
    }, intervamenor);


}
