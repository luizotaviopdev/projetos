let count = 1
let slide = document.getElementById('radio1')

setInterval(() => {
    nextimage();
}, 3000);

function nextimage() {
    count++
    if (count > 4) {
        count = 1
    }

    document.getElementById('radio' + count).checked = true

    setTimeout(() => {
        document.getElementById(`radio${count}-after`).checked = true
    }, 320);



    setInterval(() => {

    }, 500);

}
