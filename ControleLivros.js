import Livro from "../model/Livro";

const baseURL = "http://localhost:3030/livros";

export default class ControleLivros {

    async obterLivros() {
        const resposta = await fetch(baseURL, { method: "GET" });
        const dados = await resposta.json();

        return dados.map(l => new Livro(
            l._id ?? "",
            l.titulo,
            l.resumo,
            l.autores
        ));
    }

    async excluir(codigo) {
        const resposta = await fetch(`${baseURL}/${codigo}`, { method: "DELETE" });
        return resposta.ok;
    }

    async incluir(livro) {
        const livroMongo = {
            titulo: livro.titulo,
            resumo: livro.resumo,
            autores: livro.autores
        };

        const resposta = await fetch(baseURL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(livroMongo)
        });

        return resposta.ok;
    }
}
