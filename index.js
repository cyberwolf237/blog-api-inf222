const express = require('express');
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./swagger');

const app = express();

// Middleware pour parser le JSON
app.use(express.json());

// Documentation Swagger UI accessible sur /api-docs
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Importation et montage des routes
const articlesRouter = require('./routes/articles');
app.use('/api/articles', articlesRouter);

// Route de base
app.get('/', (req, res) => {
  res.json({ 
    message: 'API Blog opérationnelle !',
    documentation: 'http://localhost:3000/api-docs'
  });
});

// Démarrage du serveur
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${PORT}`);
  console.log(`Documentation Swagger : http://localhost:${PORT}/api-docs`);
});