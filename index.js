const express = require('express');
const app = express();

app.use(express.json());

const articlesRouter = require('./routes/articles');
app.use('/api/articles', articlesRouter);

// Route de base
app.get('/', (req, res) => {
  res.json({ message: 'API Blog opérationnelle !' });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${PORT}`);
});