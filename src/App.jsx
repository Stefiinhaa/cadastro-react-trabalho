import { useState } from "react";
import Formulario from "./formulario";
import Listagem from "./Listagem";
import Titulo from "./Titulo";
import Header from "./header";
import Footer from "./footer";

function App() {
  const [produtos, setProdutos] = useState([
    {
      "codigo": "123456",
      "nome": "Maria",
      "preco": "30,00",
      "quantidade": "3",
      "validade": "08/07/26"
    },
     {
      "codigo": "196456",
      "nome": "João",
      "preco": "30,00",
      "quantidade": "2",
      "validade": "20/06/26"
    },
     {
      "codigo": "123776",
      "nome": "Ana",
      "preco": "30,00",
      "quantidade": "1",
      "validade": "12/10/26"
    },
    // Nota: Mudei o código da Eduarda para "123777" pois o código deve ser único 
    // para não dar conflito na hora de editar/excluir
    {
      "codigo": "123777", 
      "nome": "eduarda",
      "preco": "30,00",
      "quantidade": "4",
      "validade": "13/11/26"
    }
  ]);

  // Novo estado para controlar qual produto está sendo editado
  const [produtoEditando, setProdutoEditando] = useState(null);

  // Esta função agora salva um novo produto ou atualiza um existente
  function salvarProduto(produto) {
    if (produtoEditando) {
      // Se está editando, encontra o produto pelo código e atualiza os dados
      setProdutos(produtos.map(p => p.codigo === produto.codigo ? produto : p));
      setProdutoEditando(null); // Limpa o estado após a edição
    } else {
      // Se não está editando, adiciona como novo
      setProdutos([...produtos, produto]);
    }
  }
  
  function excluirProduto(codigo){
    setProdutos(produtos.filter(produto => produto.codigo != codigo));
  }

  // Função que será chamada ao clicar no botão "Editar"
  function iniciarEdicao(produto) {
    setProdutoEditando(produto);
  }

  return (
    <>
      <Header />
      <Titulo texto="Cadastro de Produtos"/>
      
      {/* Passamos o produtoEditando para o formulário saber se deve preencher os campos */}
      <Formulario adicionar={ salvarProduto } produtoEditando={ produtoEditando } />
      
    
      <Listagem dados={ produtos } remover={excluirProduto} editar={ iniciarEdicao }/>
      
      <Footer />
    </>
  );
}

export default App