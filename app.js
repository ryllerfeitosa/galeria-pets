'use strict'

const preencherGaleria = async function() {
    const galeria = document.getElementById('containerGaleria')
    const raca  = document.getElementById('raca').value
    const urlImagens   = await getUrlImagens(raca)

    const fotos = urlImagens.map(criarFoto)

    galeria.replaceChildren(...fotos)

}

const criarFoto = function(urlFoto){
    const foto = document.createElement('img')
    foto.src = urlFoto
    foto.className = 'foto'
    return foto
}

const getUrlImagens = async function(raca){
    const url = `https://dog.ceo/api/breed/${raca}/images`
    const response  = await fetch(url)
    const data      = await response.json()

    return data.message
}

document.getElementById('pesquisar').addEventListener('click', preencherGaleria)