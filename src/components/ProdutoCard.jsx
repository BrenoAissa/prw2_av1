function ProdutoCard({ produto, onAdicionarAoCarrinho }) {
  return (
    <div className="produto-card">
      <div className="produto-imagem">
        <img src={produto.imagem} alt={produto.nome} />
      </div>
      <h3>{produto.nome}</h3>
      <p className="produto-marca">Marca: <strong>{produto.marca}</strong></p>
      <p className="produto-descricao">{produto.descricao}</p>
      <p className="produto-categoria">{produto.categoria}</p>
      <div className="produto-footer">
        <span className="preco">R$ {produto.preco.toFixed(2).replace('.', ',')}</span>
        <button
          className="btn-comprar"
          onClick={() => onAdicionarAoCarrinho(produto)}
        >
          Adicionar ao Carrinho
        </button>
      </div>
    </div>
  );
}

export default ProdutoCard;