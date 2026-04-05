import { useState, useEffect } from "react";

function Formulario({ adicionar, produtoEditando }) {
    const [codigo, setCodigo] = useState("");
    const [nome, setNome] = useState("");
    const [preco, setPreco] = useState("");
    const [validade, setValidade] = useState("");
    const [quantidade, setQuantidade] = useState("");

    useEffect(() => {
        if (produtoEditando) {
            setCodigo(produtoEditando.codigo);
            setNome(produtoEditando.nome);
            setPreco(produtoEditando.preco);
            setValidade(produtoEditando.validade);
            setQuantidade(produtoEditando.quantidade);
        }
    }, [produtoEditando]);

    function buttonClick() {
        if (codigo == "" || nome == "" || preco == ""  || validade == "" || quantidade == "" ) {
            alert("Preencha todos os campos");
            return;
        }
        let produto = {
            "codigo": codigo,
            "nome": nome,
            "preco": preco,
            "validade": validade,
            "quantidade": quantidade
        }
        
        adicionar(produto);
        
        setCodigo("");
        setNome("");
        setPreco("");
        setValidade("");
        setQuantidade("");
    }

    return(
        <form>
            <div>
                <label htmlFor="codigo">Código:</label>
                <input value={ codigo } onChange={ (e) => setCodigo(e.target.value) }
                 type="text" id="codigo" size="12" maxLength="12" />
            </div>
            <div>
                <label htmlFor="nome">Nome:</label>
                <input value={ nome } onChange={ (e) => setNome(e.target.value) }
                type="text" id="nome" size="30" maxLength="30"/>
            </div>
             <div>
                <label htmlFor="preco">Preço:</label>
                <input value={ preco } onChange={ (e) => setPreco(e.target.value) }
                type="text" id="preco" size="30" maxLength="30"/>
            </div>
             <div>
                <label htmlFor="validade">Validade:</label>
                <input value={ validade } onChange={ (e) => setValidade(e.target.value) }
                type="text" id="validade" size="30" maxLength="30"/>
            </div>
             <div>
                <label htmlFor="quantidade">Quantidade:</label>
                <input value={ quantidade } onChange={ (e) => setQuantidade(e.target.value) }
                type="text" id="quantidade" size="30" maxLength="30"/>
            </div>
            <div id="divbotao">
                <button onClick={ buttonClick } type="button" id="cadastrar">
                    {produtoEditando ? "Salvar Edição" : "Cadastrar"}
                </button>
            </div>
        </form>
    );
}
export default Formulario;