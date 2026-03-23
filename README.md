# Blog API - INF222

API Backend pour la gestion d'un blog simple.
Développée avec Node.js, Express et SQLite.

**Auteur** : KAMGAING FOTSO HERMAN GAETAN  
**Matricule** : 24H2030 
**UE** : INF222 – EC1

---

## Installation

1. Cloner le projet
2. Installer les dépendances :
```
npm install
```
3. Lancer le serveur :
```
node index.js
```
4. L'API est accessible sur : `http://localhost:3000`

---

## Endpoints

### Créer un article
- **POST** `/api/articles`
- Body JSON :
```json
{
  "titre": "Mon article",
  "contenu": "Contenu de l'article",
  "auteur": "Nom Auteur",
  "categorie": "Technologie",
  "tags": ["nodejs", "api"]
}
```

### Lire tous les articles
- **GET** `/api/articles`
- Filtres optionnels : `?categorie=Tech&auteur=John&date=2026-03-23`

### Lire un article par ID
- **GET** `/api/articles/:id`

### Modifier un article
- **PUT** `/api/articles/:id`

### Supprimer un article
- **DELETE** `/api/articles/:id`

### Rechercher un article
- **GET** `/api/articles/search?query=texte`

---

## Codes HTTP utilisés

| Code | Signification |
|------|--------------|
| 200  | Succès |
| 201  | Création réussie |
| 400  | Requête mal formée |
| 404  | Article non trouvé |
| 500  | Erreur serveur |

---

## Structure du projet
```
blog-api/
├── index.js          → Point d'entrée du serveur
├── database.js       → Connexion et initialisation SQLite
├── routes/
│   └── articles.js   → Tous les endpoints de l'API
├── blog.db           → Base de données SQLite (générée automatiquement)
└── README.md         → Documentation
```