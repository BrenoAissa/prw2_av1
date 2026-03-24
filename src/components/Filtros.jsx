function Filtros({
  categorias,
  marcas,
  categoriaSelecionada,
  marcaSelecionada,
  onCategoria,
  onMarca
}) {
  return (
    <section className="filtros">
      <div className="filtro-grupo">
        <h3>Categorias</h3>
        <div className="botoes-filtro">
          {categorias.map(categoria => (
            <button
              key={categoria}
              className={`btn-filtro ${categoriaSelecionada === categoria ? 'ativo' : ''}`}
              onClick={() => onCategoria(categoria)}
            >
              {categoria}
            </button>
          ))}
        </div>
      </div>

      <div className="filtro-grupo">
        <h3>Marcas</h3>
        <div className="botoes-filtro">
          {marcas.map(marca => (
            <button
              key={marca}
              className={`btn-filtro ${marcaSelecionada === marca ? 'ativo' : ''}`}
              onClick={() => onMarca(marca)}
            >
              {marca}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Filtros;