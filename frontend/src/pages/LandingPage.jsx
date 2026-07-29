import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

function LandingPage() {
  const [items, setItems] = useState([])
  const [categoriaFiltro, setCategoriaFiltro] = useState('')

  // Busca os itens na API quando a página carrega, ou quando o filtro muda
  useEffect(() => {
    const url = categoriaFiltro
  ? `${import.meta.env.VITE_API_URL}/items?category=${categoriaFiltro}`
  : `${import.meta.env.VITE_API_URL}/items`

    fetch(url)
      .then(res => res.json())
      .then(data => setItems(data))
      .catch(err => console.error('Erro ao buscar itens:', err))
  }, [categoriaFiltro])

  return (
    <div className="landing">
      <header className="hero">
        <h1>Vortex Marketplace</h1>
        <p>Desapego universitário e economia circular no campus.</p>
        <p>
          Compre, venda ou doe livros, calculadoras, jalecos e outros itens
          para quem está começando a faculdade.
        </p>
        <div className="cta-buttons">
          <Link to="/app" className="btn-primary">Anunciar um item</Link>
          <a href="#vitrine" className="btn-secondary">Buscar itens</a>
        </div>
      </header>

      <section className="stats">
        <div className="stat-card">
          <strong>120+</strong>
          <span>itens anunciados</span>
        </div>
        <div className="stat-card">
          <strong>45</strong>
          <span>doações realizadas</span>
        </div>
        <div className="stat-card">
          <strong>300+</strong>
          <span>estudantes ativos</span>
        </div>
      </section>

      
        <section className="vitrine" id="vitrine"></section>
        <h2>Últimos anúncios</h2>

        <div className="filtros">
          <button onClick={() => setCategoriaFiltro('')}>Todos</button>
          <button onClick={() => setCategoriaFiltro('Livros')}>Livros</button>
          <button onClick={() => setCategoriaFiltro('Engenharia')}>Engenharia</button>
          <button onClick={() => setCategoriaFiltro('Computação')}>Computação</button>
        </div>

        <div className="lista-itens">
          {items.length === 0 && <p>Nenhum item encontrado.</p>}
          {items.map(item => (
            <div key={item.id} className="item-card">
              {item.imageUrl && (
                <img src={item.imageUrl} alt={item.title} className="item-image" />
              )}
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <span className="categoria">{item.category}</span>
              <strong>{item.isDonation ? 'Doação' : `R$ ${item.price}`}</strong>
              <span className="contato">📞 {item.contact}</span>
            </div>
          ))}
        </div>
      
    </div>
  )
}

export default LandingPage