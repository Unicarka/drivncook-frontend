# Système d'Authentification - DRIV'N COOK

## Vue d'ensemble

Le système d'authentification de DRIV'N COOK permet aux utilisateurs de se connecter et d'accéder aux différentes parties de l'application selon leur rôle (admin ou user).

## Fonctionnalités

### 🔐 Connexion
- Page de connexion automatique au chargement du site
- Authentification via l'API backend
- Gestion des tokens JWT
- Mémorisation de la session

### 👤 Inscription
- Création de compte utilisateur
- Choix du rôle (admin ou user)
- Validation des données

### 🛡️ Protection des Routes
- Redirection automatique vers la page de connexion si non authentifié
- Accès restreint selon le rôle utilisateur
- Protection des pages admin

### 🔄 Gestion des Sessions
- Stockage sécurisé des tokens
- Rafraîchissement automatique des tokens
- Déconnexion propre

## Structure des Fichiers

```
js/
├── auth.js              # Service d'authentification
├── route-guard.js       # Protection des routes
├── notifications.js     # Système de notifications
├── app.js              # Application principale
├── config.js           # Configuration globale
└── login.js            # Logique de connexion
```

## Utilisation

### 1. Connexion

L'utilisateur arrive automatiquement sur la page de connexion (`login.html`) s'il n'est pas authentifié.

```javascript
// Exemple de connexion
const response = await window.authService.login(email, password);
if (response.success) {
    // Redirection automatique selon le rôle
    // admin -> dashboard.html
    // user -> index.html
}
```

### 2. Protection des Routes

Chaque page vérifie automatiquement l'authentification :

```javascript
// Vérification automatique dans route-guard.js
if (!window.authService.isLoggedIn()) {
    window.location.href = 'login.html';
}
```

### 3. Gestion des Rôles

- **Admin** : Accès complet à toutes les pages (dashboard, camions, achats, ventes)
- **User** : Accès limité aux pages publiques et franchise

### 4. Déconnexion

```javascript
// Déconnexion automatique
await window.authService.logout();
window.location.href = 'login.html';
```

## Configuration

### URLs de l'API

```javascript
// Dans config.js
api: {
    baseUrl: 'http://localhost:8000',
    endpoints: {
        login: '/users/login',
        register: '/users/register',
        logout: '/users/logout',
        refreshToken: '/users/refresh',
        users: '/users'
    }
}
```

### Messages

```javascript
// Messages d'interface
messages: {
    loginSuccess: 'Connexion réussie !',
    loginError: 'Email ou mot de passe incorrect',
    logoutSuccess: 'Déconnexion réussie',
    accountCreated: 'Compte créé avec succès'
}
```

## Sécurité

### Tokens JWT
- Stockage sécurisé dans localStorage
- Rafraîchissement automatique
- Nettoyage lors de la déconnexion

### Validation
- Validation côté client et serveur
- Protection contre les injections
- Gestion des erreurs

## Développement

### Ajouter une nouvelle page protégée

1. Ajouter la page dans `route-guard.js`
2. Inclure les scripts nécessaires
3. Tester les permissions selon le rôle

### Modifier les permissions

```javascript
// Dans route-guard.js
checkAuth() {
    const user = window.authService.getCurrentUser();
    if (user.role === 'admin') {
        // Accès complet
    } else if (user.role === 'user') {
        // Accès limité
    }
}
```

## Dépannage

### Problèmes courants

1. **Erreur de connexion** : Vérifier que le backend est démarré sur `localhost:8000`
2. **Redirection en boucle** : Vérifier les tokens dans localStorage
3. **Permissions refusées** : Vérifier le rôle de l'utilisateur

### Debug

```javascript
// Vérifier l'état de l'authentification
console.log(window.authService.isLoggedIn());
console.log(window.authService.getCurrentUser());

// Vérifier les tokens
console.log(localStorage.getItem('authToken'));
```

## Support

Pour toute question ou problème, consultez la documentation du backend ou contactez l'équipe de développement.
