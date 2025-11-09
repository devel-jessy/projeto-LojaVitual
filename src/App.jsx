import './App.css';
import CardProduto from './components/CardProduto/CardProduto';

function App() {
  const produtos = [
    {
      id: 1,
      nome: 'Geladeira Frost Free 400L',
      preco: 3599.9,
      descricao: 'Geladeira frost free com controle eletrônico, prateleiras de vidro e baixo consumo de energia.',
      imagem: '/img/geladeira.jpg',
    },
    {
      id: 2,
      nome: 'Micro-ondas 30L Inox',
      preco: 899.9,
      descricao: 'Micro-ondas com diversas funções pré-programadas e painel digital.',
      imagem: '/img/microondas.jpg',
    },
    {
      id: 3,
      nome: 'Liquidificador 900W',
      preco: 249.9,
      descricao: 'Copo de 2L, 12 velocidades e função pulsar, ideal para sucos e vitaminas.',
      imagem: '/img/liquidificador.jpg',
    },
    {
      id: 4,
      nome: 'Máquina de Lavar 12kg',
      preco: 2899.9,
      descricao: 'Vários ciclos de lavagem, reaproveitamento de água e painel intuitivo.',
      imagem: '/img/maquina-lavar.jpg',
    },
    {
      id: 5,
      nome: 'Fogão 4 Bocas Automático',
      preco: 1599.9,
      descricao: 'Mesa de vidro temperado, acendimento automático e forno com luz interna.',
      imagem: '/img/fogao.jpg',
    },
    {
      id: 6,
      nome: 'Aspirador de Pó 1600W',
      preco: 499.9,
      descricao: 'Alto poder de sucção, filtro HEPA e cabo longo para maior alcance.',
      imagem: '/img/aspirador.jpg',
    },
  ];

  return (
    <div className="app">
      <header className="app__header">
        <div className="app__logo" aria-label="Logotipo da loja">
          Loja EletroTech
        </div>
        <nav className="app__nav" aria-label="Navegação principal">
          <a href="#eletrodomesticos">Eletrodomésticos</a>
          <a href="#ofertas">Ofertas</a>
          <a href="#contato">Contato</a>
        </nav>
      </header>

      <main className="app__main">
        <section
          id="eletrodomesticos"
          className="lista-produtos"
          aria-label="Lista de produtos de eletrodomésticos"
        >
          {produtos.map((produto) => (
            <CardProduto
              key={produto.id}
              imagem={produto.imagem}
              nome={produto.nome}
              preco={produto.preco}
              descricao={produto.descricao}
            />
          ))}
        </section>
      </main>

      <footer className="app__footer" id="contato">
        <p>&copy; {new Date().getFullYear()} Loja EletroTech - Todos os direitos reservados.</p>
      </footer>
    </div>
  );
}

export default App;
