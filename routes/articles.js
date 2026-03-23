const express = require('express');
const router = express.Router();
const db = require('../database');

/**
 * @swagger
 * components:
 *   schemas:
 *     Article:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *           description: Identifiant unique auto-incrémenté
 *         titre:
 *           type: string
 *           description: Titre de l'article
 *         contenu:
 *           type: string
 *           description: Corps de l'article
 *         auteur:
 *           type: string
 *           description: Nom de l'auteur
 *         date:
 *           type: string
 *           description: Date de création (YYYY-MM-DD)
 *         categorie:
 *           type: string
 *           description: Catégorie de l'article
 *         tags:
 *           type: string
 *           description: Tags séparés par virgules
 *     ArticleInput:
 *       type: object
 *       required:
 *         - titre
 *         - contenu
 *         - auteur
 *         - categorie
 *       properties:
 *         titre:
 *           type: string
 *         contenu:
 *           type: string
 *         auteur:
 *           type: string
 *         categorie:
 *           type: string
 *         tags:
 *           type: string
 */

/**
 * @swagger
 * /api/articles:
 *   post:
 *     summary: Créer un nouvel article
 *     tags: [Articles]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ArticleInput'
 *     responses:
 *       201:
 *         description: Article créé avec succès
 *       400:
 *         description: Champs obligatoires manquants
 */
router.post('/', (req, res) => {
  const { titre, contenu, auteur, categorie, tags } = req.body;

  if (!titre || !contenu || !auteur || !categorie) {
    return res.status(400).json({ erreur: 'titre, contenu, auteur et categorie sont obligatoires' });
  }

  const date = new Date().toISOString().split('T')[0];
  const tagsStr = Array.isArray(tags) ? tags.join(',') : (tags || '');

  const stmt = db.prepare('INSERT INTO articles (titre, contenu, auteur, date, categorie, tags) VALUES (?, ?, ?, ?, ?, ?)');
  const result = stmt.run(titre, contenu, auteur, date, categorie, tagsStr);

  res.status(201).json({ message: 'Article créé avec succès', id: result.lastInsertRowid });
});

/**
 * @swagger
 * /api/articles/search:
 *   get:
 *     summary: Rechercher des articles par titre ou contenu
 *     tags: [Articles]
 *     parameters:
 *       - in: query
 *         name: query
 *         schema:
 *           type: string
 *         required: true
 *         description: Texte à rechercher
 *     responses:
 *       200:
 *         description: Liste des articles correspondants
 *       400:
 *         description: Paramètre query manquant
 */
router.get('/search', (req, res) => {
  const { query } = req.query;
  if (!query) {
    return res.status(400).json({ erreur: 'Le paramètre query est obligatoire' });
  }
  const articles = db.prepare(
    'SELECT * FROM articles WHERE titre LIKE ? OR contenu LIKE ?'
  ).all(`%${query}%`, `%${query}%`);
  res.status(200).json({ articles });
});

/**
 * @swagger
 * /api/articles:
 *   get:
 *     summary: Lire tous les articles (avec filtres optionnels)
 *     tags: [Articles]
 *     parameters:
 *       - in: query
 *         name: categorie
 *         schema:
 *           type: string
 *         description: Filtrer par catégorie
 *       - in: query
 *         name: auteur
 *         schema:
 *           type: string
 *         description: Filtrer par auteur
 *       - in: query
 *         name: date
 *         schema:
 *           type: string
 *         description: Filtrer par date (YYYY-MM-DD)
 *     responses:
 *       200:
 *         description: Liste des articles
 */
router.get('/', (req, res) => {
  const { categorie, auteur, date } = req.query;
  let query = 'SELECT * FROM articles WHERE 1=1';
  const params = [];

  if (categorie) { query += ' AND categorie = ?'; params.push(categorie); }
  if (auteur) { query += ' AND auteur = ?'; params.push(auteur); }
  if (date) { query += ' AND date = ?'; params.push(date); }

  const articles = db.prepare(query).all(...params);
  res.status(200).json({ articles });
});

/**
 * @swagger
 * /api/articles/{id}:
 *   get:
 *     summary: Lire un article par ID
 *     tags: [Articles]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Article trouvé
 *       404:
 *         description: Article non trouvé
 */
router.get('/:id', (req, res) => {
  const article = db.prepare('SELECT * FROM articles WHERE id = ?').get(req.params.id);
  if (!article) return res.status(404).json({ erreur: 'Article non trouvé' });
  res.status(200).json({ article });
});

/**
 * @swagger
 * /api/articles/{id}:
 *   put:
 *     summary: Modifier un article existant
 *     tags: [Articles]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ArticleInput'
 *     responses:
 *       200:
 *         description: Article modifié avec succès
 *       404:
 *         description: Article non trouvé
 */
router.put('/:id', (req, res) => {
  const article = db.prepare('SELECT * FROM articles WHERE id = ?').get(req.params.id);
  if (!article) return res.status(404).json({ erreur: 'Article non trouvé' });

  const { titre, contenu, auteur, categorie, tags } = req.body;
  const tagsStr = Array.isArray(tags) ? tags.join(',') : (tags || article.tags);

  db.prepare(
    'UPDATE articles SET titre = ?, contenu = ?, auteur = ?, categorie = ?, tags = ? WHERE id = ?'
  ).run(
    titre || article.titre,
    contenu || article.contenu,
    auteur || article.auteur,
    categorie || article.categorie,
    tagsStr,
    req.params.id
  );

  res.status(200).json({ message: 'Article modifié avec succès' });
});

/**
 * @swagger
 * /api/articles/{id}:
 *   delete:
 *     summary: Supprimer un article
 *     tags: [Articles]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Article supprimé avec succès
 *       404:
 *         description: Article non trouvé
 */
router.delete('/:id', (req, res) => {
  const article = db.prepare('SELECT * FROM articles WHERE id = ?').get(req.params.id);
  if (!article) return res.status(404).json({ erreur: 'Article non trouvé' });

  db.prepare('DELETE FROM articles WHERE id = ?').run(req.params.id);
  res.status(200).json({ message: 'Article supprimé avec succès' });
});

module.exports = router;