# Démonstration des Fonctionnalités

Ce fichier explique comment tester toutes les fonctionnalités implémentées dans l'application.

## Démarrage de l'application

```bash
npm start
```

L'application sera accessible à l'adresse : http://localhost:3000

## Test des Exercices

### Exercice 1 : État et Effets - Recherche en Temps Réel

1. **Ouvrir l'application** dans votre navigateur
2. **Taper dans la barre de recherche** (par exemple : "iPhone", "Mac", "iPad")
3. **Observer le debounce** : La recherche ne se déclenche qu'après 500ms d'inactivité
4. **Vérifier le message** : "Recherche en cours pour : [terme]"
5. **Voir les résultats filtrés** s'afficher automatiquement

**Fonctionnalités à tester :**
- ✅ Recherche en temps réel
- ✅ Debounce de 500ms
- ✅ Filtrage automatique des produits
- ✅ Feedback utilisateur

### Exercice 2 : Context et Internationalisation

1. **Localiser le sélecteur de langue** en haut à droite de l'interface
2. **Changer la langue** de français vers anglais
3. **Observer les changements** :
   - Titre de l'application
   - Placeholder de recherche
   - Boutons et messages
   - Interface complète
4. **Revenir au français** pour vérifier la cohérence

**Fonctionnalités à tester :**
- ✅ Changement de langue en temps réel
- ✅ Traductions complètes (FR/EN)
- ✅ Persistance de la langue sélectionnée
- ✅ Interface cohérente dans les deux langues

### Exercice 3 : Hooks Personnalisés

1. **Ouvrir la console du navigateur** (F12)
2. **Tester useDebounce** :
   - Taper dans la barre de recherche
   - Observer les logs de debounce
3. **Tester useLocalStorage** :
   - Changer de page
   - Recharger la page
   - Vérifier que la page courante est conservée
4. **Vérifier la réutilisabilité** des hooks

**Fonctionnalités à tester :**
- ✅ Hook useDebounce fonctionnel
- ✅ Hook useLocalStorage persistant
- ✅ Hooks réutilisables dans différents composants
- ✅ Gestion d'erreurs appropriée

### Exercice 4 : Gestion Asynchrone et Pagination

1. **Observer le chargement initial** avec le spinner
2. **Tester la pagination** :
   - Naviguer entre les pages avec les boutons
   - Cliquer sur les numéros de page
   - Vérifier les boutons précédent/suivant
3. **Tester le rechargement** :
   - Cliquer sur le bouton "Recharger"
   - Observer l'indicateur de chargement
   - Vérifier que les données sont actualisées
4. **Tester la recherche avec pagination** :
   - Effectuer une recherche
   - Vérifier que la pagination se réinitialise

**Fonctionnalités à tester :**
- ✅ États de chargement (loading, error, success)
- ✅ Navigation entre pages
- ✅ Bouton de rechargement
- ✅ Synchronisation recherche/pagination
- ✅ Indicateurs visuels appropriés

## Fonctionnalités Bonus

### Mode Sombre/Clair
1. **Localiser le bouton de thème** en haut à droite
2. **Basculer entre les modes** :
   - Mode clair (par défaut)
   - Mode sombre
3. **Observer les changements** :
   - Couleurs de fond
   - Couleurs de texte
   - Composants adaptés

### Design Responsive
1. **Redimensionner la fenêtre** du navigateur
2. **Observer l'adaptation** :
   - Grille des produits
   - Navigation
   - Sélecteurs
3. **Tester sur mobile** (outils de développement)

## Vérification des Hooks

### Dans la Console du Navigateur

```javascript
// Vérifier que les hooks sont disponibles
console.log('Hooks disponibles:', {
  useDebounce: typeof useDebounce,
  useLocalStorage: typeof useLocalStorage,
  useProductSearch: typeof useProductSearch
});

// Tester le localStorage
localStorage.getItem('currentPage');
```

### Vérification des Composants

1. **ProductSearch** : Recherche avec debounce
2. **ProductList** : Affichage et pagination
3. **ThemeToggle** : Basculement de thème
4. **LanguageSelector** : Changement de langue
5. **App** : Gestion des contextes

## Problèmes Courants

### L'application ne se lance pas
- Vérifier que `npm install` a été exécuté
- Vérifier la version de Node.js (>= 14)
- Vérifier les erreurs dans la console

### Les traductions ne fonctionnent pas
- Vérifier que le LanguageContext est bien configuré
- Vérifier la structure des traductions
- Vérifier l'utilisation du hook useLanguage

### La pagination ne fonctionne pas
- Vérifier que les données mock sont chargées
- Vérifier la logique de pagination dans useProductSearch
- Vérifier les props passées au composant ProductList

## Validation Finale

Pour valider que tous les exercices sont fonctionnels :

- [ ] Exercice 1 : Recherche en temps réel avec debounce
- [ ] Exercice 2 : Internationalisation complète (FR/EN)
- [ ] Exercice 3 : Hooks personnalisés réutilisables
- [ ] Exercice 4 : Pagination et gestion asynchrone
- [ ] Bonus : Mode sombre et design responsive

Si tous les points sont cochés, félicitations ! Vous avez implémenté avec succès tous les exercices du TP React Hooks.
