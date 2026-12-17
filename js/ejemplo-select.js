// de los select podemos obtener el value del option, el ídice del option y el texto del option
let fotos = ["default.jpg", "europa.jpg", "america.jpg", "africa.jpg", "asia.jpg"];

function ver() {
    let select = document.getElementById("opciones");
    // let valor = select.value;
    let indice = select.selectedIndex;
    // let opcion = select.options[indice].text;
    //console.log(valor, indice, opcion)

    let foto = document.getElementById("foto");
    foto.setAttribute("src", "./images/" + fotos[indice]);
    let titulo = document.getElementById("titulo");
    if (indice == 0) {
        titulo.setAttribute("class", "rojo");
    } else {
        titulo.setAttribute("class", "");
    }
}