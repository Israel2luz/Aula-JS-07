// Manioulação de DOM
// Capturar Elementos

// Captura elementos por Id
// let section = document.querySelector(`#identificador`)
// let body = document.querySelector(`body`)

// //Captura elementos por Classe
// //let section = document.querySelector(`.identificador`)

// //Captura elementos por Tags
// //let section = document.querySelector(`section`)

// //Adicionando Classes
// section.classList.add("oiSom")
// body.classList.add(`testando`)

// //Removendo Classes
// //section.classList.remove(`oiSom`)
// body.classList.remove(`testando`)

// //Escrevendo dentro de Tags
// let h1 = document.querySelector(`#titulo`)
// h1.innerText = "Aprendda a sonegar impostos com ..."

// // Criando Tags 
// section.innerHTML +=`<p> Alguma coisa </p>`

// //Criando Tag 
// let div = document.createElement(`div`)

// //capturando uma Tag
// let body = document.querySelector(`body`)

// //Escrevedno um H2 dentro da nossa div
// div.innerHTML = `<H2>Alguma coisa aqui</h2>`

// // Inseri a div para dentro do body
// body.appendChild(div)

function alterarTexto() {
    let p = document.querySelector(`#texto`)
    if (p.textContent === "Texto original") {
        p.innerText = "Texto alterado"
        return        
    }
    p.innerText = "Texto original"
}

function alterarCorDiv() {
    let div = document.querySelector(".box")
    div.classList.toggle(`ativo`)
}

// Exercício 9 — Carrinho simples

// HTML:

// 	<input type="text" class="input-produto" placeholder="Digite um produto">
// <button class="btn-add">Adicionar</button>

// <ul class="lista-produtos"></ul>

// Objetivo:
// Ao clicar no botão:

// Capturar o valor do input
// Criar um <li>
// Inserir na lista
// Limpar o input

function listaSupermercado() {
    let input = document.querySelector(".input-produto")
    let ul = document.querySelector(".lista-produtos")
    ul.innerHTML+= `<li>${input.value}</li>`
    input.value = ""
}