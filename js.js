let sonbir = ""
function hisobla(event, knopka) {
    let input = document.querySelector("input")
    let sonlar = "0123456789"
    let ishoralar = "+-*/"

    if (sonlar.includes(knopka.innerHTML)) {
        sonBir += knopka.innerTEX
        console.log(sonbir);
        input.value = sonbir
    } else if (knopka.innerHTML == "C") {
        sonbir = ""
        input.value = sonbir
    } else if (ishoralar.includes(knopka.innerTEX)) {
        sonbir += knopka.innerHTML
        console.log(sonbir);
        input.value = sonbir
    } else if (knopka.innerHTML == "=") {
        let result = eval(sonbir)
        sonbir = result
        input.value = result
    }
}