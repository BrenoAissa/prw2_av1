function Carrinho({ carrinho, onRemover, onAtualizarQuantidade }) {
  const total = carrinho.reduce((acc, item) => acc + (item.preco * item.quantidade), 0);

  return (
    <section className="carrinho">
      <h2>Seu Carrinho</h2>
      {carrinho.length > 0 ? (
        <>
          <div className="items-carrinho">
            {carrinho.map(item => (

              <div key={item.id} className="item-carrinho">
                <div className="item-info">
                  <h4>{item.nome}</h4>
                  <p>Marca: {item.marca}</p>
                  <p>Preço un.: R$ {item.preco.toFixed(2).replace('.', ',')}</p>
                </div>

                <div className="item-quantidade">
                  <button onClick={() => onAtualizarQuantidade(item.id, item.quantidade - 1)}>-</button>
                  <span>{item.quantidade}</span>
                  <button onClick={() => onAtualizarQuantidade(item.id, item.quantidade + 1)}>+</button>
                </div>

                <div className="item-subtotal">
                  <p>Subtotal: R$ {(item.preco * item.quantidade).toFixed(2).replace('.', ',')}</p>
                </div>

                <button
                  className="btn-remover"
                  onClick={() => onRemover(item.id)}
                >
                  Remover
                </button>
              </div>
            ))}
          </div>

          <div className="carrinho-total">
            <h3>Total: R$ {total.toFixed(2).replace('.', ',')}</h3>
            <button className="btn-finalizar">Finalizar Compra</button>
          </div>
          
        </>
      ) : (
        <p className="carrinho-vazio">Seu carrinho está vazio!</p>
      )}
    </section>
  );
}

export default Carrinho;