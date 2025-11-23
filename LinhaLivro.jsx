export default function LinhaLivro({ livro, excluir }) {
    return (
        <tr>
            <td>{livro.titulo}</td>
            <td>{livro.resumo}</td>
            <td>{livro.autores.join(", ")}</td>
            <td>
                <button
                    className="btn btn-danger"
                    onClick={() => excluir(livro.codigo)}
                >
                    Excluir
                </button>
            </td>
        </tr>
    );
}
