import express from 'express';
import cors from 'cors';
import { JSONFilePreset } from 'lowdb/node';

// Conecta ao arquivo db.json. Se ele estiver vazio, usa { items: [] } como valor inicial.
const db = await JSONFilePreset('db.json', { items: [] });

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3000;

// Criar um novo anuncio
app.post('/items', async (req, res) => {
  const { title, description, category, price, isDonation, imageUrl, contact, ownerId } = req.body;

  if (!title || !category || !contact || !ownerId) {
    return res.status(400).json({ error: 'Titulo, categoria, contato e identificacao do usuario sao obrigatorios.' });
  }

  const newItem = {
    id: Date.now().toString(),
    title,
    description: description || '',
    category,
    price: isDonation ? null : price,
    isDonation: !!isDonation,
    imageUrl: imageUrl || '',
    contact,
    ownerId,
    createdAt: new Date().toISOString(),
  };

  db.data.items.push(newItem);
  await db.write();

  res.status(201).json(newItem);
});

// Listar itens, com filtro opcional por categoria (?category=Livros)
app.get('/items', (req, res) => {
  const { category } = req.query;

  if (category) {
    const filtered = db.data.items.filter(item => item.category === category);
    return res.json(filtered);
  }

  res.json(db.data.items);
});

// Deletar um item pelo ID
app.delete('/items/:id', async (req, res) => {
  const { id } = req.params;
  const { ownerId } = req.query;

  const item = db.data.items.find(item => item.id === id);

  if (!item) {
    return res.status(404).json({ error: 'Item nao encontrado.' });
  }

  if (item.ownerId !== ownerId) {
    return res.status(403).json({ error: 'Voce nao tem permissao para excluir este item.' });
  }

  db.data.items = db.data.items.filter(item => item.id !== id);
  await db.write();

  res.status(204).send();
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});