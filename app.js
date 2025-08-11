let numSecreto = 0;
let intentos = 0;
let numSorteados = [];
let numMax = 10;

function asignarTextoElemento(elemento, texto) {
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return
}

function verificarIntento() {
    let numDeUsuario = parseInt(document.getElementById('valorUsuario').value);
    if (numDeUsuario === numSecreto) {
        asignarTextoElemento('p', `Acertastes el número en ${intentos} ${intentos === 1 ? 'vez' : 'veces'}`);
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
        if (numDeUsuario > numSecreto) {
            asignarTextoElemento('p', 'El número secreto es menor');
        } else {
            asignarTextoElemento('p', 'El número secreto es mayor');
        }
        intentos ++;
        limpiarInput();
    }
    return;
}

function limpiarInput() {
    document.querySelector('#valorUsuario').value = '';
}

function reiniciarJuego() {
    //limpiar caja
    limpiarInput();
    //generar texto de intervalos de números
    //generar número secreto
    //generar intentos
    condicionesIniciales();
   //desahiblitar de boton de nuevo
   document.querySelector('#reiniciar').setAttribute('disabled', 'true');
}

function generarNumSecreto() {
    let numGenerado = Math.floor(Math.random() * numMax)+1;
    console.log(numGenerado);
    console.log(numSorteados);
    if (numSorteados.length == numMax) {
        asignarTextoElemento('p', 'Has llegado al limite de números posibles');
    } else {
        //si el número generado está includo en la lista
        if (numSorteados.includes(numGenerado)) {
            return generarNumSecreto();
        } else {
            numSorteados.push(numGenerado);
            return numGenerado;
        }
    }
    
}

function condicionesIniciales() {
    asignarTextoElemento('h1', 'Juego del número secreto');
    asignarTextoElemento('p', `Indica un número del 1 - ${numMax}`);
    numSecreto = generarNumSecreto();
    intentos = 1;
}
condicionesIniciales()
