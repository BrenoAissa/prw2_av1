function Header({ totalItens, onCarrinhoClick }) {
  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
        </div>
        <button className="btn-carrinho" onClick={onCarrinhoClick}>
          Carrinho ({totalItens})
        </button>
      </div>
    </header>
  );
}

export default Header;