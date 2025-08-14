# Guide des Commits - TP React Hooks

Ce guide détaille les commits à effectuer pour documenter le travail réalisé sur chaque exercice.

## 📝 Structure des Commits

Chaque exercice doit faire l'objet d'au moins un commit avec un message mentionnant le numéro de l'exercice.

## 🚀 Séquence des Commits

### 1. Commit Initial - Structure du Projet
```bash
git add .
git commit -m "feat: Initialisation du projet TP React Hooks

- Structure de base avec Create React App
- Composants de base (ProductList, ProductSearch, ThemeToggle)
- Configuration Bootstrap et styles de base
- README initial avec instructions des exercices"
```

### 2. Exercice 1 - État et Effets
```bash
git add src/hooks/useDebounce.js src/components/ProductSearch.js src/App.js
git commit -m "feat(exercice-1): Implémentation de la recherche en temps réel avec debounce

- Création du hook useDebounce personnalisé
- Modification de ProductSearch pour utiliser la recherche
- Implémentation du debounce de 500ms
- Communication entre composants via props
- Feedback utilisateur pendant la recherche

Résout l'exercice 1 : État et Effets"
```

### 3. Exercice 2 - Context et Internationalisation
```bash
git add src/contexts/ src/components/LanguageSelector.js src/App.js
git commit -m "feat(exercice-2): Implémentation du système d'internationalisation

- Création du LanguageContext pour la gestion des langues
- Système de traductions français/anglais complet
- Hook personnalisé useLanguage pour simplifier l'usage
- Composant LanguageSelector avec design cohérent
- Intégration dans tous les composants
- Changement de langue en temps réel

Résout l'exercice 2 : Context et Internationalisation"
```

### 4. Exercice 3 - Hooks Personnalisés
```bash
git add src/hooks/useLocalStorage.js src/hooks/useProductSearch.js
git commit -m "feat(exercice-3): Création de hooks personnalisés réutilisables

- Hook useLocalStorage pour la persistance des données
- Mise à jour de useProductSearch pour utiliser les hooks personnalisés
- Hooks robustes avec gestion d'erreurs appropriée
- API familière (même interface que useState)
- Intégration dans la logique de pagination

Résout l'exercice 3 : Hooks Personnalisés"
```

### 5. Exercice 4 - Gestion Asynchrone et Pagination
```bash
git add src/components/ProductList.js src/data/ src/hooks/useProductSearch.js
git commit -m "feat(exercice-4): Implémentation de la pagination et gestion asynchrone

- Système de pagination complet avec navigation
- Bouton de rechargement avec indicateur de chargement
- Gestion d'état asynchrone (loading, error, success)
- Données mock pour simuler une API
- Synchronisation entre recherche et pagination
- Persistance de la page courante dans localStorage

Résout l'exercice 4 : Gestion Asynchrone et Pagination"
```

### 6. Documentation et Configuration
```bash
git add README.md DEMO.md IMPLEMENTATION_SUMMARY.md .eslintrc.js
git commit -m "docs: Documentation complète et configuration finale

- README mis à jour avec toutes les solutions
- Guide de démonstration des fonctionnalités
- Résumé complet de l'implémentation
- Configuration ESLint pour la qualité du code
- Documentation des captures d'écran à ajouter"
```

### 7. Commit Final - Validation
```bash
git add .
git commit -m "feat: Validation finale de tous les exercices

- Tous les exercices implémentés et testés
- Application fonctionnelle et prête pour la production
- Code optimisé et sans erreurs de compilation
- Documentation complète et guides d'utilisation
- Fonctionnalités bonus implémentées (mode sombre, responsive)

TP React Hooks - COMPLÉTÉ ✅"
```

## 🔄 Workflow Git Recommandé

### Avant de commencer
```bash
# Vérifier le statut
git status

# Voir les branches
git branch -a

# Vérifier le remote
git remote -v
```

### Pendant le développement
```bash
# Voir les modifications
git diff

# Ajouter des fichiers spécifiques
git add <fichier>

# Commiter avec un message descriptif
git commit -m "feat: Description de la fonctionnalité"

# Pousser régulièrement
git push origin main
```

### Vérifications avant commit
```bash
# Vérifier le statut
git status

# Voir les modifications à commiter
git diff --cached

# Vérifier la compilation
npm run build

# Tester l'application
npm start
```

## 📋 Checklist des Commits

- [ ] **Commit Initial** - Structure du projet
- [ ] **Exercice 1** - Recherche en temps réel avec debounce
- [ ] **Exercice 2** - Internationalisation (FR/EN)
- [ ] **Exercice 3** - Hooks personnalisés
- [ ] **Exercice 4** - Pagination et gestion asynchrone
- [ ] **Documentation** - README et guides
- [ ] **Commit Final** - Validation complète

## 🎯 Messages de Commit Recommandés

### Format
```
feat(exercice-X): Description courte

- Détail de la fonctionnalité 1
- Détail de la fonctionnalité 2
- Détail de la fonctionnalité 3

Résout l'exercice X : Nom de l'exercice
```

### Types de Commit
- `feat:` - Nouvelle fonctionnalité
- `fix:` - Correction de bug
- `docs:` - Documentation
- `style:` - Formatage du code
- `refactor:` - Refactorisation
- `test:` - Tests
- `chore:` - Maintenance

## 🚨 Points d'Attention

1. **Commiter régulièrement** - Ne pas attendre la fin pour commiter
2. **Messages descriptifs** - Expliquer clairement ce qui a été fait
3. **Tester avant commit** - S'assurer que l'application fonctionne
4. **Documentation à jour** - Mettre à jour le README à chaque exercice
5. **Captures d'écran** - Ajouter les captures d'écran dans le README

## 📸 Captures d'Écran Requises

Pour chaque exercice, ajouter dans le README :
- Interface principale
- Fonctionnalité spécifique en action
- Résultats de l'implémentation

## 🎉 Validation Finale

Une fois tous les commits effectués :
1. Vérifier que l'application fonctionne
2. Tester toutes les fonctionnalités
3. Valider la compilation de production
4. Mettre à jour le README avec les captures d'écran
5. Pousser le commit final

**Félicitations ! Vous avez complété le TP React Hooks avec succès ! 🎊**
