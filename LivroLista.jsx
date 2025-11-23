import React, { useEffect, useState } from "react";
import ControleLivros from "../controle/ControleLivros";
import LinhaLivro from "./LinhaLivro";

const controlador = new ControleLivros();

export default function LivroLista() {
    const [livros, setLivros] = useState([]);
    const [carregado, setCarregado] = useState(false);

    useEffect(() => {
        controlador.obterLivros()
            .then(lista => {
                setLivros(lista);
                setCarregado(true);
            });
    }, [carregado]);

    const excluir = (codigo) => {
        controlador.excluir(codigo)
            .then(() => setCarregado(false));
    };

    return (
        <main className="container">
            <h1>Catálogo de Livros</h1>

            <table className="table">
                <thead>
                    <tr>
                        <th>Título</th>
                        <th>Resumo</th>
                        <th>Autores</th>
                        <th>Ações</th>
                    </tr>
                </thead>
                <tbody>
                    {livros.map((livro, index) => (
                        <LinhaLivro
                            key={index}
                            livro={livro}
                            excluir={excluir}
                        />
                    ))}
                </tbody>
            </table>
        </main>
    );
}
