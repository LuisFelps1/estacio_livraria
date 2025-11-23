import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import ControleLivros from "../controle/ControleLivros";
import Livro from "./Livro";

const controlador = new ControleLivros();

export default function LivroDados() {
    const navigate = useNavigate();

    const [titulo, setTitulo] = useState("");
    const [resumo, setResumo] = useState("");
    const [autores, setAutores] = useState("");

    const incluir = (event) => {
        event.preventDefault();

        const livro = new Livro(
            "",
            titulo,
            resumo,
            autores.split("\n")
        );

        controlador.incluir(livro)
            .then(() => navigate("/"));
    };

    return (
        <main className="container">
            <h1>Incluir Livro</h1>

            <form onSubmit={incluir}>
                <div className="mb-3">
                    <label className="form-label">Título</label>
                    <input
                        type="text"
                        className="form-control"
                        value={titulo}
                        onChange={e => setTitulo(e.target.value)}
                    />
                </div>

                <div className="mb-3">
                    <label className="form-label">Resumo</label>
                    <textarea
                        className="form-control"
                        rows="3"
                        value={resumo}
                        onChange={e => setResumo(e.target.value)}
                    />
                </div>

                <div className="mb-3">
                    <label className="form-label">Autores (um por linha)</label>
                    <textarea
                        className="form-control"
                        rows="3"
                        value={autores}
                        onChange={e => setAutores(e.target.value)}
                    />
                </div>

                <button type="submit" className="btn btn-primary">
                    Salvar
                </button>
            </form>
        </main>
    );
}
