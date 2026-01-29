let count = 1
let slide = document.getElementById('radio1')
let interva = 3000
let intervamenor = 320

setInterval(() => {
    nextimage();
}, interva);

function nextimage() {

    interva = 3000
    intervamenor = 320

    document.querySelectorAll(".radio").forEach((item) => {
        if (item.checked) {
            let change = Number(item.id.replace('radio', ''))

            if (change != count) {
                interva = 5000
                intervamenor = 520
            }
        }
    });


    count++
    if (count > 4) {
        count = 1
    }

    document.getElementById('radio' + count).checked = true

    setTimeout(() => {
        document.getElementById(`radio${count}-after`).checked = true
    }, intervamenor);


}
