# MEAN Customer — Gestion des clients

Application Full Stack **MEAN** (MongoDB, Express, Angular, Node.js) pour créer, consulter, modifier et supprimer des clients.

## Fonctionnalités

- **Liste** de tous les clients
- **Ajout** d'un client (nom, téléphone, e-mail, date)
- **Détail** d'un client
- **Modification** et **suppression**
- API REST consommée par le frontend Angular via `HttpClient`

## Technologies

| Domaine | Outils |
| --- | --- |
| Frontend | Angular 19 (composants standalone, SSR), Angular Material, Bootstrap 5 |
| Backend | Node.js, Express 5 |
| Base de données | MongoDB, Mongoose |

## Lancer le projet

Prérequis : Node.js, Angular CLI (`npm install -g @angular/cli`) et une base MongoDB (locale ou Atlas).

### Backend

```bash
cd backend
npm install
```

Crée un fichier `backend/.env` :

```env
MONGODB_URI=mongodb://localhost:27017/customers
```

```bash
npm start
```

L'API tourne sur http://localhost:3000

### Frontend (nouveau terminal)

```bash
cd frontend
npm install
ng serve
```

L'application s'ouvre sur http://localhost:4200

## API

| Méthode | Endpoint | Description |
| --- | --- | --- |
| GET | /api/customers | Liste des clients |
| GET | /api/customers/:id | Détail d'un client |
| POST | /api/customers | Créer un client |
| PUT | /api/customers/:id | Modifier un client |
| DELETE | /api/customers/:id | Supprimer un client |

## Structure

```
backend/
├── app.js               Serveur Express et connexion MongoDB
├── models/Customer.js   Schéma Mongoose
└── routes/customers.js  Routes CRUD
frontend/src/app/
├── list/      Liste des clients
├── create/    Formulaire d'ajout
├── details/   Fiche client
├── edit/      Formulaire de modification
├── models/customer.model.ts
└── services/customer.service.ts
```
