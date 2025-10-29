const d = document; 
let imgN1 = [
    {nombre: "Alemania", url: "imagenes/Alemania.png"},
    {nombre: "Austria", url: "imagenes/Austria.png"},
    {nombre: "Bizancio", url: "imagenes/Bizancio.png"},
    {nombre: "persa", url: "imagenes/persa.png"},
    {nombre: "Rusia", url: "imagenes/Rusia.png"},
    {nombre: "china", url: "imagenes/china.png"},
    {nombre: "Alemania", url: "imagenes/Alemania.png"},
    {nombre: "Austria", url: "imagenes/Austria.png"},
    {nombre: "Bizancio", url: "imagenes/Bizancio.png"},
    {nombre: "persa", url: "imagenes/persa.png"},
    {nombre: "Rusia", url: "imagenes/Rusia.png"},
    {nombre: "china", url: "imagenes/china.png"}
];
let imgN2 = [
    {nombre: "Alemania", url: "imagenes/Alemania.png"},
    {nombre: "Austria", url: "imagenes/Austria.png"},
    {nombre: "Bizancio", url: "imagenes/Bizancio.png"},
    {nombre: "persa", url: "imagenes/persa.png"},
    {nombre: "Rusia", url: "imagenes/Rusia.png"},
    {nombre: "china", url: "imagenes/china.png"},
    {nombre: "Hirohito", url: "imagenes/Hirohito.png"},
    {nombre: "Francia", url: "imagenes/Francia.jpg"},
    {nombre: "Alemania", url: "imagenes/Alemania.png"},
    {nombre: "Austria", url: "imagenes/Austria.png"},
    {nombre: "Bizancio", url: "imagenes/Bizancio.png"},
    {nombre: "persa", url: "imagenes/persa.png"},
    {nombre: "Rusia", url: "imagenes/Rusia.png"},
    {nombre: "china", url: "imagenes/china.png"},
    {nombre: "Hirohito", url: "imagenes/Hirohito.png"},
    {nombre: "Francia", url: "imagenes/Francia.jpg"}
];
let imgN3 = [
    {nombre: "Alemania", url: "imagenes/Alemania.png"},
    {nombre: "Austria", url: "imagenes/Austria.png"},
    {nombre: "Bizancio", url: "imagenes/Bizancio.png"},
    {nombre: "persa", url: "imagenes/persa.png"},
    {nombre: "Rusia", url: "imagenes/Rusia.png"},
    {nombre: "china", url: "imagenes/china.png"},
    {nombre: "Hirohito", url: "imagenes/Hirohito.png"},
    {nombre: "Francia", url: "imagenes/Francia.jpg"},
    {nombre: "polonialit", url: "imagenes/polonialit.svg"}, 
    {nombre: "mongol", url: "imagenes/mongol.png"},
    {nombre: "Alemania", url: "imagenes/Alemania.png"},
    {nombre: "Austria", url: "imagenes/Austria.png"},
    {nombre: "Bizancio", url: "imagenes/Bizancio.png"},
    {nombre: "persa", url: "imagenes/persa.png"},
    {nombre: "Rusia", url: "imagenes/Rusia.png"},
    {nombre: "china", url: "imagenes/china.png"},
    {nombre: "Hirohito", url: "imagenes/Hirohito.png"},
    {nombre: "Francia", url: "imagenes/Francia.jpg"},
    {nombre: "polonialit", url: "imagenes/polonialit.svg"},
    {nombre: "mongol", url: "imagenes/mongol.png"}
];

let tablero = d.querySelector(".tablero");
let imagenNombre = [];
let imagenId = [];
let aciertos = 0;
let nivel = 1;
let intentos = 0;
let tiempo = 120;
let mostrarNivel = d.querySelector(".nivel");
let mostrarIntentos = d.querySelector(".intentos");
let mostrarTiempo = d.querySelector(".tiempo");
let mostrarAciertos = d.querySelector(".aciertos");
let tiempoTranscurrido;
let btnInicio = d.querySelector(".btn-iniciar");
let imagenNivel;

let sonidoSeleccionar = new Audio("./sonidos/select.mp3");
let sonidoCorrecto = new Audio("./sonidos/good.mp3");
let sonidoError = new Audio("./sonidos/fail.mp3");
let sonidoGanar = new Audio("./sonidos/finish.mp3");
let sonidoPerder = new Audio("./sonidos/game-over.mp3");

function reproducirSonido(sonido) {
    sonido.pause();
    sonido.currentTime = 0;
    sonido.play().catch(() => {}); 
}

btnInicio.addEventListener("click", function(){
    btnInicio.disabled = true;
    iniciarTiempo();
    agregarImagnes();
    mostrarNivel.textContent = nivel;
});

function iniciarTiempo() {
    clearInterval(tiempoTranscurrido);
    let aviso10s = false;

    tiempoTranscurrido = setInterval(() => {
        tiempo--;
        mostrarTiempo.textContent = tiempo;

        if (tiempo === 10 && !aviso10s) {
            alert("¡Corre, se acaba el tiempo!");
            mostrarTiempo.classList.add("tiempo-agotado");
            aviso10s = true;
        } else if (tiempo <= 0) {
            clearInterval(tiempoTranscurrido);
            alert("El tiempo se acabó — perdiste");
            reproducirSonido(sonidoPerder);
            setTimeout(() => location.reload(), 2000);
        }
    }, 1000);
}

function agregarImagnes() {
    tablero.innerHTML = ""; 

    if (nivel === 1) imagenNivel = imgN1;
    else if (nivel === 2) imagenNivel = imgN2;
    else if (nivel === 3) imagenNivel = imgN3;

    imagenNivel.sort(()=>Math.random() -0.5)

    imagenNivel.forEach((imagen, i) => {
        let div = d.createElement("div");
        div.className = "col-3";
        let img = d.createElement("img");
        img.className = "img-fluid altura-img";
        img.id = i;
        img.src = "imagenes/amongus.jpg";
        img.addEventListener("click", mostrarImg);
        div.appendChild(img);
        tablero.appendChild(div);
    });
}

function mostrarImg() {
    reproducirSonido(sonidoSeleccionar);
    let imgId = this.getAttribute("id");
    this.src = imagenNivel[imgId].url;
    imagenNombre.push(imagenNivel[imgId].nombre);
    imagenId.push(imgId);

    if (imagenNombre.length == 2) {
        setTimeout(compararImg, 300);
    }
}

function compararImg() {
    let imagenesTablero = d.querySelectorAll(".tablero div img");

    if (imagenNombre[0] == imagenNombre[1] && imagenId[0] != imagenId[1]) {
        alert("Felicitaciones adivinaste");
        reproducirSonido(sonidoCorrecto);
        imagenesTablero[imagenId[0]].src = "imagenes/ok.webp";
        imagenesTablero[imagenId[1]].src = "imagenes/ok.webp";
        imagenesTablero[imagenId[0]].removeEventListener("click", mostrarImg);
        imagenesTablero[imagenId[1]].removeEventListener("click", mostrarImg);
        aciertos++;
        mostrarAciertos.textContent = aciertos;
    } else if (imagenId[0] === imagenId[1]) {
        alert("Debes escoger otra imagen");
        reproducirSonido(sonidoError);
        imagenesTablero[imagenId[0]].src = "imagenes/amongus.jpg";
        intentos++;
        mostrarIntentos.textContent = intentos;
    } else {
        alert("Fallaste las imágenes son diferentes");
        reproducirSonido(sonidoError);
        imagenesTablero[imagenId[0]].src = "imagenes/amongus.jpg";
        imagenesTablero[imagenId[1]].src = "imagenes/amongus.jpg";
        intentos++;
        mostrarIntentos.textContent = intentos;
    }

    imagenNombre = [];
    imagenId = [];

    if (nivel === 1 && aciertos === 6) {
        alert("Felicidades, pasaste al siguiente nivel :D");
        reproducirSonido(sonidoGanar);
        nivel++;
        tiempo = 90;
        reiniciarNivel();
    } else if (nivel === 2 && aciertos === 8) {
        alert("Pasaste al tercer nivel :O");
        reproducirSonido(sonidoGanar);
        nivel++;
        tiempo = 60;
        reiniciarNivel();
    } else if (nivel === 3 && aciertos === 10) {
        alert("¡Ganaste el juego, por ahora qB)!");
        reproducirSonido(sonidoGanar);
        setTimeout(() => location.reload(), 3000);
    }
}

function reiniciarNivel() {
    mostrarNivel.textContent = nivel;
    intentos = 0;
    aciertos = 0;
    mostrarIntentos.textContent = intentos;
    mostrarAciertos.textContent = aciertos;
    mostrarTiempo.textContent = tiempo;
    iniciarTiempo();
    agregarImagnes();
}