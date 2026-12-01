const API_URL = "http://localhost:3000"

const btnCadastrar = document.getElementById("btnCadastrar")
const btnCancelar = document.getElementById("btnCancelar")

const modal = document.getElementById("modalCadastro")

const form = document.getElementById("formProduto")

const tabela = document.getElementById("tabela")

const pesquisa = document.getElementById("pesquisa")

const mensagemVazia = document.getElementById("mensagemVazia")

let idEditando = null

btnCadastrar.addEventListener("click", () => {

    modal.showModal()

})

btnCancelar.addEventListener("click", () => {

    modal.close()

})

modal.addEventListener("close", () => {

    idEditando = null

    form.reset()

})

async function carregarProdutos() {

    try {

        const resposta = await fetch(API_URL + "/listar")

        const produtos = await resposta.json()

        tabela.innerHTML = ""

        if(produtos.length == 0){

            mensagemVazia.hidden = false

            return

        }

        mensagemVazia.hidden = true

        produtos.forEach(produto => {

            criarLinha(
                produto.id,
                produto.nome,
                produto.categoria,
                produto.marca,
                produto.preco,
                produto.quantidade,
                produto.imagem_url,
                produto.descricao,
                produto.data_lancamento,
                produto.condicao,
                produto.destaque
            )

        })

    }

    catch(erro){

        console.log(erro)

        alert("Erro ao conectar com o servidor.")

    }

}

function criarLinha(id, nome, categoria, marca, preco, quantidade, imagem, descricao, data, condicao, destaque){

    const linha = document.createElement("tr")

    const colunaImagem = document.createElement("td")
    const colunaNome = document.createElement("td")
    const colunaCategoria = document.createElement("td")
    const colunaMarca = document.createElement("td")
    const colunaPreco = document.createElement("td")
    const colunaQuantidade = document.createElement("td")
    const colunaAcoes = document.createElement("td")

    const foto = document.createElement("img")
    foto.src = imagem

    colunaImagem.append(foto)

    colunaNome.textContent = nome
    colunaCategoria.textContent = categoria
    colunaMarca.textContent = marca
    colunaPreco.textContent = preco.toLocaleString("pt-BR",{
        style:"currency",
        currency:"BRL"
    })
    colunaQuantidade.textContent = quantidade

    const btnEditar = document.createElement("button")
    btnEditar.textContent = "Editar"
    btnEditar.classList.add("btn-editar")

    btnEditar.addEventListener("click",()=>{

        idEditando = id

        document.getElementById("nome").value = nome
        document.getElementById("categoria").value = categoria
        document.getElementById("descricao").value = descricao
        document.getElementById("marca").value = marca
        document.getElementById("preco").value = preco
        document.getElementById("quantidade").value = quantidade
        document.getElementById("imagem").value = imagem
        document.getElementById("data").value = data

        if(condicao == "Novo"){
            document.getElementById("novo").checked = true
        }else{
            document.getElementById("usado").checked = true
        }

        document.getElementById("destaque").checked = destaque

        modal.showModal()

    })

    const btnExcluir = document.createElement("button")
    btnExcluir.textContent = "Excluir"
    btnExcluir.classList.add("btn-excluir")

    btnExcluir.addEventListener("click",()=>{

        if(confirm("Deseja excluir este produto?")){
            deletarProduto(id)
        }

    })

    colunaAcoes.append(btnEditar, btnExcluir)

    linha.append(
        colunaImagem,
        colunaNome,
        colunaCategoria,
        colunaMarca,
        colunaPreco,
        colunaQuantidade,
        colunaAcoes
    )

    tabela.append(linha)

}

form.addEventListener("submit",async(evento)=>{

    evento.preventDefault()

    if(idEditando){

        await atualizarProduto(idEditando)

    }else{

        await cadastrarProduto()

    }

})

async function cadastrarProduto(){

    const produto = {

        nome: document.getElementById("nome").value.trim(),
        categoria: document.getElementById("categoria").value,
        descricao: document.getElementById("descricao").value.trim(),
        marca: document.getElementById("marca").value.trim(),
        preco: Number(document.getElementById("preco").value),
        quantidade: Number(document.getElementById("quantidade").value),
        imagem: document.getElementById("imagem").value.trim(),
        data_lancamento: document.getElementById("data").value,
        condicao: document.querySelector("input[name='condicao']:checked").value,
        destaque: document.getElementById("destaque").checked

    }

    try{

        const resposta = await fetch(API_URL + "/cadastrar",{

            method:"POST",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify(produto)

        })

        if(resposta.ok){

            modal.close()

            carregarProdutos()

        }else{

            alert("Erro ao cadastrar produto.")

        }

    }catch(erro){

        console.log(erro)

        alert("Erro de conexão.")

    }

}

async function atualizarProduto(id){

    const produto = {

        nome: document.getElementById("nome").value.trim(),
        categoria: document.getElementById("categoria").value,
        descricao: document.getElementById("descricao").value.trim(),
        marca: document.getElementById("marca").value.trim(),
        preco: Number(document.getElementById("preco").value),
        quantidade: Number(document.getElementById("quantidade").value),
        imagem: document.getElementById("imagem").value.trim(),
        data_lancamento: document.getElementById("data").value,
        condicao: document.querySelector("input[name='condicao']:checked").value,
        destaque: document.getElementById("destaque").checked

    }

    try{

        const resposta = await fetch(API_URL + "/atualizar/" + id,{

            method:"PUT",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify(produto)

        })

        if(resposta.ok){

            modal.close()

            carregarProdutos()

        }else{

            alert("Erro ao atualizar.")

        }

    }catch(erro){

        console.log(erro)

        alert("Erro de conexão.")

    }

}

async function deletarProduto(id){

    try{

        const resposta = await fetch(API_URL + "/deletar/" + id,{

            method:"DELETE"

        })

        if(resposta.ok){

            carregarProdutos()

        }else{

            alert("Erro ao excluir.")

        }

    }catch(erro){

        console.log(erro)

        alert("Erro de conexão.")

    }

}

pesquisa.addEventListener("keyup",()=>{

    const texto = pesquisa.value.toLowerCase()

    const linhas = tabela.querySelectorAll("tr")

    linhas.forEach((linha)=>{

        const nome = linha.children[1].textContent.toLowerCase()

        if(nome.includes(texto)){

            linha.style.display = ""

        }else{

            linha.style.display = "none"

        }

    })

})

carregarProdutos()