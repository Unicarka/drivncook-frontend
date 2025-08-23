# DRIV'N COOK Frontend

Frontend statique pour la plateforme de gestion des services franchisés DRIV'N COOK.

## 🚀 Fonctionnalités

### Système de Connexion Centralisé
- **Page de connexion unique** (`login.html`) - Point d'entrée principal du site
- **Authentification simulée** avec redirection basée sur le type d'utilisateur
- **Inscription** et **mot de passe oublié** via modales
- **Gestion des sessions** avec localStorage

### Interface Adaptative
- **Page d'accueil intelligente** (`index.html`) qui s'adapte au type d'utilisateur
- **Navigation conditionnelle** - éléments d'administration masqués pour les franchisés
- **Contenu personnalisé** selon le rôle de l'utilisateur

### Espaces Utilisateurs

#### 👨‍💼 Administrateurs
- **Dashboard complet** (`dashboard.html`) avec gestion globale
- **Vue d'ensemble** du réseau de franchisés
- **Statistiques** et **analyses** détaillées

#### 🚚 Franchisés
- **Espace personnel** (`franchise.html`) avec fonctionnalités dédiées
- **Gestion du profil** et **modification des informations**
- **Suivi du camion** : état, pannes, maintenance
- **Historique des ventes** par catégories :
  - 🍔 Burgers, Tacos, Frites
  - 🌮 Sandwichs ou Plats cuisinés
  - 🥤 Boissons
  - 🧁 Petites douceurs / Desserts
- **Suivi des approvisionnements** et commandes
- **Ventes hebdomadaires** avec chiffre d'affaires

## 🛠️ Installation et Lancement

### Prérequis
- Node.js (version 14 ou supérieure)
- npm

### Installation
```bash
# Cloner le projet (si applicable)
# cd drivncook-frontend

# Installer les dépendances
npm install
```

### Lancement
```bash
# Démarrer le serveur de développement
npm run dev
```

Le site sera accessible à l'adresse : `http://localhost:5173`

### Alternatives de lancement
```bash
# Avec Python (si disponible)
python -m http.server 8000

# Avec npx serve directement
npx serve . -l 5173

# Avec Live Server (extension VS Code)
# Clic droit sur index.html → "Open with Live Server"
```

## 🔐 Comptes de Démonstration

### Administrateur
- **Email** : `admin@drivncook.com`
- **Mot de passe** : `admin123`
- **Redirection** : `dashboard.html`

### Franchisé
- **Email** : `franchise@drivncook.com`
- **Mot de passe** : `franchise123`
- **Redirection** : `index.html` (page d'accueil adaptée)

## 📁 Structure du Projet

```
drivncook-frontend/
├── index.html              # Page d'accueil adaptative
├── login.html              # Page de connexion centralisée
├── dashboard.html          # Dashboard administrateur
├── franchise.html          # Espace franchisé
├── camions.html           # Gestion des camions
├── achats.html            # Gestion des achats
├── ventes.html            # Suivi des ventes
├── assets/                # Images et icônes
├── css/                   # Styles
│   ├── style.css
│   └── responsive.css
├── js/                    # Scripts JavaScript
│   ├── main.js           # Fonctionnalités globales
│   ├── login.js          # Logique de connexion
│   ├── index.js          # Logique page d'accueil
│   └── franchise.js      # Logique espace franchisé
├── package.json           # Configuration npm
└── README.md
```

## 🔄 Flux de Navigation

1. **Arrivée sur le site** → `login.html`
2. **Connexion réussie** :
   - **Admin** → `dashboard.html`
   - **Franchisé** → `index.html` (page d'accueil adaptée)
3. **Page d'accueil adaptative** :
   - **Admin** : Accès au dashboard, navigation complète
   - **Franchisé** : Accès à l'espace personnel, navigation simplifiée

## 🔌 Intégration Backend

### Endpoints d'Authentification Attendus

#### Connexion
```javascript
POST /api/auth/login
{
  "email": "user@example.com",
  "password": "password123"
}

Response:
{
  "success": true,
  "userType": "admin|franchise",
  "userName": "Nom de l'utilisateur",
  "token": "jwt_token"
}
```

#### Inscription
```javascript
POST /api/auth/register
{
  "email": "user@example.com",
  "password": "password123",
  "userType": "franchise",
  "fullName": "Nom Complet",
  "phone": "0123456789"
}
```

#### Mot de passe oublié
```javascript
POST /api/auth/forgot-password
{
  "email": "user@example.com"
}
```

### Données Franchisé Attendues

#### Profil
```javascript
GET /api/franchise/profile
{
  "id": "franchise_id",
  "name": "Nom du franchisé",
  "email": "franchise@example.com",
  "phone": "0123456789",
  "truckId": "truck_123"
}
```

#### Camion
```javascript
GET /api/franchise/truck
{
  "id": "truck_123",
  "status": "active|maintenance|breakdown",
  "issues": [
    {
      "id": "issue_1",
      "type": "mechanical|electrical|other",
      "description": "Description du problème",
      "status": "open|in_progress|resolved",
      "date": "2025-01-15"
    }
  ]
}
```

#### Ventes
```javascript
GET /api/franchise/sales?period=weekly
{
  "period": "2025-W03",
  "totalRevenue": 12500.50,
  "categories": {
    "burgers_tacos": {
      "revenue": 6500.25,
      "quantity": 150
    },
    "sandwiches_plats": {
      "revenue": 3200.00,
      "quantity": 80
    },
    "boissons": {
      "revenue": 1800.25,
      "quantity": 200
    },
    "desserts": {
      "revenue": 1000.00,
      "quantity": 50
    }
  }
}
```

#### Commandes
```javascript
GET /api/franchise/orders
{
  "orders": [
    {
      "id": "order_123",
      "type": "supply|equipment",
      "status": "pending|confirmed|delivered",
      "items": [...],
      "totalAmount": 500.00,
      "orderDate": "2025-01-15",
      "deliveryDate": "2025-01-20"
    }
  ]
}
```

## 🎨 Personnalisation

### Styles
- **CSS principal** : `css/style.css`
- **Responsive** : `css/responsive.css`
- **Couleurs principales** : Bleu foncé (#1a1a2e), Rouge (#e74c3c)

### JavaScript
- **Fonctionnalités globales** : `js/main.js`
- **Logique de connexion** : `js/login.js`
- **Page d'accueil** : `js/index.js`
- **Espace franchisé** : `js/franchise.js`

## 📱 Responsive Design

Le site est entièrement responsive et s'adapte aux écrans :
- **Desktop** : Navigation complète, grilles larges
- **Tablet** : Navigation adaptée, grilles moyennes
- **Mobile** : Menu hamburger, grilles empilées

## 🔧 Développement

### Ajout de nouvelles fonctionnalités
1. Créer les fichiers HTML/CSS/JS nécessaires
2. Ajouter les routes dans la navigation
3. Implémenter la logique JavaScript
4. Tester sur différents types d'utilisateurs

### Modification du système de connexion
1. Modifier `js/login.js` pour les nouvelles logiques
2. Adapter `js/index.js` pour la détection des types d'utilisateurs
3. Mettre à jour les redirections dans `login.html`

## 📄 Licence

MIT License - Voir le fichier LICENSE pour plus de détails. 