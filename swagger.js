const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Blog API - INF222',
      version: '1.0.0',
      description: 'API Backend REST pour la gestion d\'un blog simple. Développée avec Node.js, Express et SQLite.',
      contact: {
        name: 'KAMGAING FOTSO HERMAN GAETAN',
      },
    },
    servers: [
      {
        url: 'http://localhost:3000',
        description: 'Serveur local',
      },
    ],
  },
  apis: ['./routes/*.js'],
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = swaggerSpec;