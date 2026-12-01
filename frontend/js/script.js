const API_URL = "http://localhost:3000"

const lista = document.getElementById("listarProdutos")
const mensagemVazia = document.getElementById("mensagemVazia")
const btnProdutos = document.getElementById("btnProdutos")

btnProdutos.addEventListener("click", () => {

    document.getElementById("produtos").scrollIntoView({
        behavior: "smooth"
    })

})

async function carregarProdutos() {

    try {

        const resposta = await fetch(API_URL + "/listar")

        const produtos = await resposta.json()

        lista.innerHTML = ""

        if (produtos.length == 0) {

            mensagemVazia.hidden = false
            lista.append(mensagemVazia)
            return

        }

        mensagemVazia.hidden = true

        produtos.forEach(produto => {

            criarCard(
                produto.nome,
                produto.categoria,
                produto.descricao,
                produto.marca,
                produto.preco,
                produto.imagem_url,
                produto.destaque
            )

        })

    } catch (erro) {

        console.log(erro)

        alert("Erro ao conectar com o servidor.")

    }

}

function criarCard(nome, categoria, descricao, marca, preco, imagem, destaque) {

    const card = document.createElement("article")
    card.classList.add("card-produto")

    const foto = document.createElement("img")
    foto.src = imagem
    foto.alt = nome

    const titulo = document.createElement("h3")
    titulo.textContent = nome

    const textoCategoria = document.createElement("p")
    textoCategoria.textContent = "Categoria: " + categoria

    const textoMarca = document.createElement("p")
    textoMarca.textContent = "Marca: " + marca

    const textoDescricao = document.createElement("p")
    textoDescricao.textContent = descricao

    const valor = document.createElement("strong")
    valor.classList.add("preco")
    valor.textContent = preco.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    })

    card.append(
        foto,
        titulo,
        textoCategoria,
        textoMarca,
        textoDescricao,
        valor
    )

    if (destaque) {

        const selo = document.createElement("span")
        selo.classList.add("destaque")
        selo.textContent = "⭐ Destaque"

        card.append(selo)

    }

    lista.append(card)

}

carregarProdutos()