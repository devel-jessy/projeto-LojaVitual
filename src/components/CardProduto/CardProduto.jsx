import './CardProduto.css';

function CardProduto({ imagem, nome, preco, descricao }) {
  const precoFormatado = preco.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });

  return (
    <article className="card-produto">
      <img
        src={imagem}
        alt={nome}
        className="card-produto__imagem"
        loading="lazy"
      />

      <div className="card-produto__conteudo">
        <h2 className="card-produto__nome">{nome}</h2>
        <p className="card-produto__preco">{precoFormatado}</p>
        <p className="card-produto__descricao">{descricao}</p>
      </div>

      <button
        type="button"
        className="card-produto__botao"
        aria-label={`Adicionar ${nome} ao carrinho`}
      >
        Adicionar ao carrinho
      </button>
    </article>
  );
}

export default CardProduto;
