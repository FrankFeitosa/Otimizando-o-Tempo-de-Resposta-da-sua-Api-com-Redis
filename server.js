const express = require("express");
const app = express();
const port = 3000

// importa Redis Client
const {createClient} = require("redis");
const client = createClient();

// Altera o endpoint get
// app.get("/", (req, res) => {
//     res.send({
//         message: "Olá, Mundo!",
//         ok: true,
//     })
// })

const listarTodosProdutos = async () => {
    const tempoEspera = 1000; // 1 segundo
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(["Produto 1", "Produto 2", "Produto 3"]);
        }, tempoEspera);
    });
};

    app.get("/", async(req, res) => {
        const produtosDoCache = await client.get("todosProdutos");
        if (produtosDoCache){
            return res.send(JSON.parse(produtosDoCache))
        };

        const produtos = await listarTodosProdutos();
        await client.set("todosProdutos", JSON.stringify(produtos), { EX: 60 });
        return res.send(produtos)
})

const iniciaServidor = async () => {
    await client.connect();
    app.listen(port, () => {
        console.log(`Servidor rodando em http://localhost:${port}`);
    });
};

iniciaServidor();
