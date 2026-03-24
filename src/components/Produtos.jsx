import ProdutoCard from './ProdutoCard';

function Produtos({ produtos, onAdicionarAoCarrinho }) {
  return (
    <section className="produtos">
      <h2>Produtos Disponíveis</h2>
      {produtos.length > 0 ? (
        <div className="grid-produtos">
          {produtos.map(produto => (
            <ProdutoCard
              key={produto.id}
              produto={produto}
              onAdicionarAoCarrinho={onAdicionarAoCarrinho}
            />
          ))}
        </div>
      ) : (
        <p className="sem-produtos">Nenhum produto encontrado com os filtros selecionados.</p>
      )}
    </section>
  );
}

export default Produtos;