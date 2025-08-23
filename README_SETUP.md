# Configuration du Système d'Authentification - DRIV'N COOK

## 🚀 Démarrage Rapide

### 1. Démarrer le Backend
```bash
cd back
npm install
npm start
```

### 2. Initialiser les Utilisateurs de Test
```bash
cd back
node server/db/init_users.js
```

### 3. Démarrer le Frontend
```bash
cd drivncook-frontend
npm run dev
```

## 👤 Comptes de Test

Une fois le backend démarré et les utilisateurs initialisés, vous pouvez utiliser :

### 🔐 Compte Administrateur
- **Email :** `admin@drivncook.fr`
- **Mot de passe :** `admin`
- **Rôle :** `admin`
- **Redirection :** `dashboard.html`

### 👤 Compte Utilisateur
- **Email :** `user@drivncook.fr`
- **Mot de passe :** `user`
- **Rôle :** `user`
- **Redirection :** `index.html`

## 🛡️ Protection des Routes

### Pages Accessibles par Rôle

#### Admin (admin)
- ✅ `dashboard.html` - Dashboard administrateur
- ✅ `camions.html` - Gestion des camions
- ✅ `achats.html` - Gestion des achats
- ✅ `ventes.html` - Gestion des ventes
- ✅ `index.html` - Page d'accueil
- ✅ `franchise.html` - Espace franchise

#### User (user)
- ✅ `index.html` - Page d'accueil
- ✅ `franchise.html` - Espace franchise
- ❌ `dashboard.html` - Accès refusé
- ❌ `camions.html` - Accès refusé
- ❌ `achats.html` - Accès refusé
- ❌ `ventes.html` - Accès refusé

## 🔧 Fonctionnement

### 1. Connexion
- L'utilisateur arrive automatiquement sur `login.html`
- Saisit ses identifiants (email/password)
- L'API backend vérifie les informations dans la base de données MongoDB
- Si valide, stockage des informations dans localStorage
- Redirection selon le rôle

### 2. Protection des Routes
- Chaque page vérifie automatiquement l'authentification
- Si non connecté → redirection vers `login.html`
- Si connecté mais pas autorisé → redirection vers `index.html`

### 3. Déconnexion
- Nettoyage complet du localStorage
- Redirection vers `login.html`

## 🗄️ Base de Données

### Structure User
```javascript
{
  name: String,           // Nom de l'utilisateur
  email: String,          // Email unique
  password: String,       // Mot de passe hashé
  role: String,           // 'admin' ou 'user'
  isActive: Boolean,      // Statut actif
  createdAt: Date,        // Date de création
  updatedAt: Date         // Date de modification
}
```

### API Endpoints
- `POST /users/login` - Connexion
- `POST /users/logout` - Déconnexion
- `POST /users/register` - Inscription
- `GET /users` - Liste des utilisateurs (admin only)

## 🐛 Dépannage

### Problème : "Erreur de connexion au serveur"
**Solution :** Vérifier que le backend est démarré sur `localhost:8000`

### Problème : "Email ou mot de passe incorrect"
**Solution :** Vérifier que les utilisateurs de test sont créés avec `node server/db/init_users.js`

### Problème : Redirection en boucle
**Solution :** Vider le localStorage et redémarrer l'application

## 📝 Notes Techniques

- **Authentification :** JWT tokens
- **Stockage :** localStorage
- **Base de données :** MongoDB avec Mongoose
- **Hashage :** bcrypt pour les mots de passe
- **API :** RESTful avec Express.js
