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
  const { title, description, category, price, isDonation, imageUrl } = req.body;

  if (!title || !category) {
    return res.status(400).json({ error: 'Titulo e categoria sao obrigatorios.' });
  }

  const newItem = {
    id: Date.now().toString(),
    title,
    description: description || '',
    category,
    price: isDonation ? null : price,
    isDonation: !!isDonation,
    imageUrl: imageUrl || '',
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
  const itemExists = db.data.items.some(item => item.id === id);

  if (!itemExists) {
    return res.status(404).json({ error: 'Item nao encontrado.' });
  }

  db.data.items = db.data.items.filter(item => item.id !== id);
  await db.write();

  res.status(204).send();
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});