function tocaSom (idElementAudio) {


document.querySelector(idElementAudio).play();

}

const listaDeTeclas = document.querySelectorAll('.tecla');

let contador = 0

while (contador < listaDeTeclas.length) {

    const tecla = listaDeTeclas[contador];
    const instrumento = tecla.classList[1];

    console.log(instrumento)

    const idAudio = `#som_${instrumento}`
    console.log(idAudio);

    tecla.onclick =  function () {
        tocaSom(idAudio);
    }

    contador = contador + 1;
    console.log(contador)

}


/*function tocaSomClap () {

document.querySelector('#som_tecla_clap').play();

}

document.querySelector('.tecla_clap').onclick = tocaSomClap


function tocaSomTim () {

document.querySelector('#som_tecla_tim').play();

}

document.querySelector('.tecla_tim').onclick = tocaSomTim

function tocaSomPuff () {

document.querySelector('#som_tecla_puff').play();

}

document.querySelector('.tecla_puff').onclick = tocaSomPuff

function tocaSomSplash () {

document.querySelector('#som_tecla_splash').play();

}

document.querySelector('.tecla_splash').onclick = tocaSomSplash

function tocaSomToim () {

document.querySelector('#som_tecla_toim').play();

}

document.querySelector('.tecla_toim').onclick = tocaSomToim

function tocaSomPsh () {

document.querySelector('#som_tecla_psh').play();

}

document.querySelector('.tecla_psh').onclick = tocaSomPsh

function tocaSomTic () {

document.querySelector('#som_tecla_tic').play();

}

document.querySelector('.tecla_tic').onclick = tocaSomTic*/