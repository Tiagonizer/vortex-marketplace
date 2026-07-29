import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

function AppMobile() {
  const myOwnerId = getOwnerId()
  const [items, setItems] = useState([])
  const [formData, setFormData] = useState({
  title: '',
  description: '',
  category: 'Livros',
  price: '',
  isDonation: false,
  imageUrl: '',
  contact: '',
})
  const [enviando, setEnviando] = useState(false)
  const [mensagem, setMensagem] = useState('')

  // Gera (ou recupera) um identificador único e anônimo para este navegador
function getOwnerId() {
  let ownerId = localStorage.getItem('vortex_owner_id')
  if (!ownerId) {
    ownerId = crypto.randomUUID()
    localStorage.setItem('vortex_owner_id', ownerId)
  }
  return ownerId
}

  // Busca os itens sempre que a página carrega
  useEffect(() => {
    buscarItens()
  }, [])

  function buscarItens() {
    fetch(`${import.meta.env.VITE_API_URL}/items`)
      .then(res => res.json())
      .then(data => setItems(data))
      .catch(err => console.error('Erro ao buscar itens:', err))
  }

  // Atualiza o formData conforme o usuário digita em qualquer campo
  function handleChange(e) {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  async function handleSubmit(e) {
    e.preventDefault() // impede o navegador de recarregar a página ao enviar o form
    setEnviando(true)
    setMensagem('')

    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/items`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, ownerId: myOwnerId }),
      })

      if (!res.ok) {
        const erro = await res.json()
        throw new Error(erro.error || 'Erro ao criar anúncio')
      }

      setMensagem('Anúncio criado com sucesso!')
      setFormData({
        title: '',
        description: '',
        category: 'Livros',
        price: '',
        isDonation: false,
        imageUrl: '',
        contact: '',
    })
      buscarItens() // recarrega a lista com o novo item incluído
    } catch (err) {
      setMensagem(`Erro: ${err.message}`)
    } finally {
      setEnviando(false)
    }
  }

  async function handleDelete(id) {
  try {
    const res = await fetch(
      `${import.meta.env.VITE_API_URL}/items/${id}?ownerId=${myOwnerId}`,
      { method: 'DELETE' }
    )
    if (!res.ok) {
      const erro = await res.json()
      alert(erro.error)
      return
    }
    buscarItens()
  } catch (err) {
    console.error('Erro ao deletar:', err)
  }
}

  return (
    <div className="app-mobile">
      <header className="app-header">
        <Link to="/">← Voltar</Link>
        <h1>Meus Anúncios</h1>
      </header>

      <form onSubmit={handleSubmit} className="form-anuncio">
        <h2>Anunciar novo item</h2>

        <input
          type="text"
          name="title"
          placeholder="Título (ex: Cálculo 1 - James Stewart)"
          value={formData.title}
          onChange={handleChange}
          required
        />

        <textarea
          name="description"
          placeholder="Descrição"
          value={formData.description}
          onChange={handleChange}
        />

        <select name="category" value={formData.category} onChange={handleChange}>
          <option value="Livros">Livros</option>
          <option value="Engenharia">Engenharia</option>
          <option value="Computação">Computação</option>
          <option value="Outros">Outros</option>
        </select>

        <label className="checkbox-label">
          <input
            type="checkbox"
            name="isDonation"
            checked={formData.isDonation}
            onChange={handleChange}
          />
          Este item é uma doação (sem custo)
        </label>

        {!formData.isDonation && (
          <input
            type="number"
            name="price"
            placeholder="Preço (R$)"
            value={formData.price}
            onChange={handleChange}
          />
        )}

        <input
          type="text"
          name="imageUrl"
          placeholder="URL da imagem (opcional)"
          value={formData.imageUrl}
          onChange={handleChange}
        />

        <input
          type="text"
          name="contact"
          placeholder="Contato (WhatsApp, Instagram ou e-mail)"
          value={formData.contact}
          onChange={handleChange}
          required
        />

        <button type="submit" disabled={enviando}>
          {enviando ? 'Enviando...' : 'Publicar anúncio'}
        </button>

        {mensagem && <p className="mensagem">{mensagem}</p>}
      </form>

      <section className="lista-meus-itens">
        <h2>Itens cadastrados</h2>
        {items.length === 0 && <p>Nenhum item cadastrado ainda.</p>}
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
    {item.ownerId === myOwnerId && (
      <button onClick={() => handleDelete(item.id)} className="btn-delete">
        Excluir
      </button>
    )}
  </div>
))}
      </section>
    </div>
  )
}

export default AppMobile