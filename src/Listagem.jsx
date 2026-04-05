function Listagem({ dados, remover, editar }){
    return(
        <>
        <hr/>
        <h2>Listagem de Produtos Cadastrados</h2>
        <table>
            <tr>
                <th>Código</th>
                <th>Nome</th>
                <th>Preço</th>
                <th>Validade</th>
                <th>Quantidade</th>
                <th>Ações</th>

            </tr>
            {
                dados.map(produto=>(
                    <tr>
                          <td>{produto.codigo}</td>
                          <td>{produto.nome}</td>
                          <td>{produto.preco}</td>
                          <td>{produto.validade}</td>
                          <td>{produto.quantidade}</td>
                          <td>
                              <button onClick={ ()=> editar(produto) }>Editar</button> 
                              <button onClick={ ()=> remover(produto.codigo) }>Excluir</button> 
                          </td>
                    </tr>
                ))
            }
        </table>
        </>
    );
}

export default Listagem;