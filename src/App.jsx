import { useState } from 'react';
import Header from './components/Header';
import Filtros from './components/Filtros';
import Produtos from './components/Produtos';
import Carrinho from './components/Carrinho';
import { produtos } from './data/produtos';
import './styles/App.css';

function App() {
  const [categoriaSelecionada, setCategoriaSelecionada] = useState('Todos');
  const [marcaSelecionada, setMarcaSelecionada] = useState('Todas');
  const [carrinho, setCarrinho] = useState([]);
  const [mostrarCarrinho, setMostrarCarrinho] = useState(false);

  const categorias = ['Todos', 'Computadores', 'Acessórios', 'Impressoras', 'Games', 'Gadgets'];
  const marcas = ['Todas', 'HP', 'Dell', 'Positivo', 'Asus', 'Xing Ling'];

  const produtosFiltrados = produtos.filter(produto => {
    const categoriaBate = categoriaSelecionada === 'Todos' || produto.categoria === categoriaSelecionada;
    const marcaBate = marcaSelecionada === 'Todas' || produto.marca === marcaSelecionada;
    return categoriaBate && marcaBate;
  });

  const adicionarAoCarrinho = (produto) => {
    const produtoExistente = carrinho.find(item => item.id === produto.id);
    
    if (produtoExistente) {
      setCarrinho(carrinho.map(item =>
        item.id === produto.id
          ? { ...item, quantidade: item.quantidade + 1 }
          : item
      ));
    } else {
      setCarrinho([...carrinho, { ...produto, quantidade: 1 }]);
    }
  };

  const removerDoCarrinho = (produtoId) => {
    setCarrinho(carrinho.filter(item => item.id !== produtoId));
  };

  const atualizarQuantidade = (produtoId, novaQuantidade) => {
    if (novaQuantidade <= 0) {
      removerDoCarrinho(produtoId);
    } else {
      setCarrinho(carrinho.map(item =>
        item.id === produtoId
          ? { ...item, quantidade: novaQuantidade }
          : item
      ));
    }
  };

  return (
    <div className="app">
      <Header 
        totalItens={carrinho.reduce((acc, item) => acc + item.quantidade, 0)}
        onCarrinhoClick={() => setMostrarCarrinho(!mostrarCarrinho)}
      />

      {mostrarCarrinho ? (
        <Carrinho 
          carrinho={carrinho}
          onRemover={removerDoCarrinho}
          onAtualizarQuantidade={atualizarQuantidade}
        />
      ) : (
        <>
          <Filtros 
            categorias={categorias}
            marcas={marcas}
            categoriaSelecionada={categoriaSelecionada}
            marcaSelecionada={marcaSelecionada}
            onCategoria={setCategoriaSelecionada}
            onMarca={setMarcaSelecionada}
          />
          <Produtos 
            produtos={produtosFiltrados}
            onAdicionarAoCarrinho={adicionarAoCarrinho}
          />
        </>
      )}
    </div>
  );
}

export default App;