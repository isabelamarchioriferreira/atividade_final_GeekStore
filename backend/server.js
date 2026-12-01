const express = require("express")
const cors = require("cors")
const mysql = require("mysql2")

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "db_geekstore"
})

db.connect((erro) => {
    if (erro) {
        console.error("Erro ao conectar ao MySQL:", erro)
    } else {
        console.log("Conectado ao banco de dados!")
    }
})

const listarProdutos = (req, res) => {

    const sql = "SELECT * FROM produtos"

    db.query(sql, (erro, resultados) => {

        if (erro) {
            return res.status(500).send("Erro ao consultar o banco")
        }

        res.send(resultados)

    })

}

const cadastrarProduto = (req, res) => {

    const {
        nome,
        categoria,
        descricao,
        marca,
        preco,
        quantidade,
        imagem,
        data_lancamento,
        condicao,
        destaque
    } = req.body

    if (
        nome &&
        categoria &&
        descricao &&
        marca &&
        preco &&
        quantidade &&
        imagem &&
        condicao
    ) {

        const sql = `
        INSERT INTO produtos
        (nome,categoria,descricao,marca,preco,quantidade,imagem_url,data_lancamento,condicao,destaque)
        VALUES (?,?,?,?,?,?,?,?,?,?)
        `

        const valores = [
            nome,
            categoria,
            descricao,
            marca,
            preco,
            quantidade,
            imagem,
            data_lancamento,
            condicao,
            destaque
        ]

        db.query(sql, valores, (erro) => {

            if (erro) {
                return res.status(500).send("Erro ao cadastrar produto")
            }

            res.send("Produto cadastrado com sucesso!")

        })

    } else {

        res.status(400).send("Preencha todos os campos obrigatórios.")

    }

}

const atualizarProduto = (req, res) => {

    const { id } = req.params

    const {
        nome,
        categoria,
        descricao,
        marca,
        preco,
        quantidade,
        imagem,
        data_lancamento,
        condicao,
        destaque
    } = req.body

    const sql = `
    UPDATE produtos
    SET
    nome=?,
    categoria=?,
    descricao=?,
    marca=?,
    preco=?,
    quantidade=?,
    imagem_url=?,
    data_lancamento=?,
    condicao=?,
    destaque=?
    WHERE id=?
    `

    const valores = [
        nome,
        categoria,
        descricao,
        marca,
        preco,
        quantidade,
        imagem,
        data_lancamento,
        condicao,
        destaque,
        id
    ]

    db.query(sql, valores, (erro) => {

        if (erro) {
            return res.status(500).send("Erro ao atualizar produto")
        }

        res.send("Produto atualizado com sucesso!")

    })

}

const deletarProduto = (req, res) => {

    const { id } = req.params

    const sql = "DELETE FROM produtos WHERE id = ?"

    db.query(sql, [id], (erro) => {

        if (erro) {
            return res.status(500).send("Erro ao excluir produto")
        }

        res.send("Produto excluído com sucesso!")

    })

}

const app = express()

app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

const porta = 3000

app.get("/listar", listarProdutos)
app.post("/cadastrar", cadastrarProduto)
app.put("/atualizar/:id", atualizarProduto)
app.delete("/deletar/:id", deletarProduto)

app.listen(porta, () => {
    console.log(`Servidor rodando na porta ${porta}`)
})