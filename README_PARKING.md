# 🚗 Fonctionnalité de Gestion des Parkings - DRIV'N COOK

## 📋 Vue d'ensemble

La nouvelle fonctionnalité de parking permet aux utilisateurs de DRIV'N COOK de :
- Voir leur parking actuel
- Consulter la liste des parkings disponibles
- Changer de parking en choisissant une place libre

## 🚀 Comment utiliser

### 1. Accès à la page Parking
- Connectez-vous à votre compte DRIV'N COOK
- Cliquez sur "Parking" dans la navigation principale
- Vous serez redirigé vers la page de gestion des parkings

### 2. Voir votre parking actuel
La section "Votre Parking Actuel" affiche :
- Le nom du parking
- Le code du parking
- L'adresse complète
- Votre place actuelle
- La capacité totale du parking

### 3. Choisir un nouveau parking
La section "Choisir un Nouveau Parking" affiche :
- Tous les parkings disponibles
- Le nombre de places libres dans chaque parking
- Un bouton pour sélectionner un parking

### 4. Se garer dans un nouveau parking
1. Cliquez sur "Choisir ce parking" pour le parking souhaité
2. Une modal s'ouvre pour vous permettre de choisir une place spécifique
3. Sélectionnez la place de votre choix parmi celles disponibles
4. Confirmez votre choix dans la boîte de dialogue
5. Votre camion sera garé à la place sélectionnée

## 🔧 Fonctionnalités techniques

### API Backend utilisée
- `GET /trucks/parkings` - Liste de tous les parkings
- `GET /trucks/parkings/:id` - Détails d'un parking avec places libres
- `POST /trucks/park` - Stationner le camion
- `GET /trucks` - Informations du camion de l'utilisateur

### Sécurité
- Authentification requise pour toutes les opérations
- Vérification des permissions utilisateur
- Validation des données côté serveur

### Interface utilisateur
- Design responsive et moderne
- Notifications en temps réel
- Gestion des états de chargement
- Messages d'erreur explicites

## 📱 Compatibilité

- ✅ Desktop (Chrome, Firefox, Safari, Edge)
- ✅ Mobile (iOS Safari, Chrome Mobile)
- ✅ Tablettes
- ✅ Design responsive

## 🚨 Dépannage

### Problèmes courants

**"Erreur lors du chargement des parkings"**
- Vérifiez votre connexion internet
- Assurez-vous que le backend est démarré sur le port 8000
- Vérifiez que votre token d'authentification est valide

**"Ce parking est complet"**
- Tous les parkings peuvent être complets
- Attendez qu'une place se libère
- Choisissez un autre parking

**"Erreur lors du stationnement"**
- Vérifiez que vous avez bien un camion
- Assurez-vous que la place est toujours libre
- Réessayez l'opération

## 🔄 Mise à jour des données

Les données sont automatiquement mises à jour :
- À chaque chargement de page
- Après chaque opération de stationnement
- En cas d'erreur, les données sont rechargées

## 📞 Support

En cas de problème :
1. Vérifiez la console du navigateur pour les erreurs
2. Contactez l'équipe technique
3. Consultez les logs du serveur backend

---

**Version :** 1.0.0  
**Dernière mise à jour :** Janvier 2025  
**Développé par :** Équipe DRIV'N COOK
