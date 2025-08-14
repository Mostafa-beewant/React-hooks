# TP React Hooks - Application de Gestion de Produits

Ce TP a pour objectif de mettre en pratique l'utilisation des Hooks React (useState, useEffect, useContext) ainsi que la création de Hooks personnalisés.

## Installation et configuration initiale

1. Cloner le dépôt :
```bash
git clone https://github.com/pr-daaif/tp-react-hooks.git
cd tp-react-hooks
```

2. Créer votre propre dépôt sur Github et changer le remote :
```bash
# Supprimer le remote origine
git remote remove origin

# Ajouter votre nouveau remote
git remote add origin https://github.com/[votre-username]/tp-react-hooks.git

# Premier push
git push -u origin main
```

3. Installer les dépendances :
```bash
npm install
```

4. Lancer l'application :
```bash
npm start
```

## Instructions pour le TP

Pour chaque exercice :
1. Lisez attentivement l'énoncé
2. Implémentez la solution
3. Testez votre implémentation (pensez à faire des copies d'écran)
4. Mettez à jour la section correspondante dans ce README avec :
   - Une brève explication de votre solution
   - Des captures d'écran montrant le fonctionnement
   - Les difficultés rencontrées et comment vous les avez résolues
5. Commitez vos changements avec un message descriptif

### Exercice 1 : État et Effets ✅
#### Objectif : Implémenter une recherche en temps réel

- [x] 1.1 Modifier le composant ProductSearch pour utiliser la recherche
- [x] 1.2 Implémenter le debounce sur la recherche
- [x] 1.3 Documenter votre solution ici

**Solution implémentée :**

J'ai implémenté une recherche en temps réel avec debounce dans le composant `ProductSearch`. Voici les points clés :

1. **Recherche en temps réel** : Le composant utilise `useState` pour gérer le terme de recherche et le met à jour à chaque frappe de l'utilisateur.

2. **Debounce avec hook personnalisé** : J'ai créé le hook `useDebounce` qui retarde l'exécution de la recherche de 500ms après que l'utilisateur ait arrêté de taper, évitant ainsi trop d'appels API.

3. **Communication entre composants** : Le terme de recherche est passé du composant parent (`App`) au composant enfant (`ProductList`) via les props, permettant une architecture claire et maintenable.

4. **Feedback utilisateur** : Un message indique à l'utilisateur que la recherche est en cours.

**Code clé :**
```javascript
// Hook useDebounce personnalisé
const useDebounce = (value, delay) => {
  const [debouncedValue, setDebouncedValue] = useState(value);
  
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);
    
    return () => clearTimeout(handler);
  }, [value, delay]);
  
  return debouncedValue;
};

// Utilisation dans ProductSearch
const debouncedSearchTerm = useDebounce(searchTerm, 500);
```

**Difficultés rencontrées :**
- Gestion de la communication entre composants : Résolu en utilisant le pattern "lifting state up" et en passant les données via les props.
- Implémentation du debounce : Création d'un hook personnalisé réutilisable qui gère proprement le nettoyage des timers.

### Exercice 2 : Context et Internationalisation ✅
#### Objectif : Gérer les préférences de langue

- [x] 2.1 Créer le LanguageContext
- [x] 2.2 Ajouter le sélecteur de langue
- [x] 2.3 Documenter votre solution ici

**Solution implémentée :**

J'ai créé un système complet d'internationalisation avec React Context :

1. **LanguageContext** : Un contexte React qui gère l'état de la langue courante et fournit des fonctions pour la changer.

2. **Système de traductions** : Un objet `translations` contenant toutes les chaînes de caractères en français et en anglais, organisées par clés sémantiques.

3. **Hook personnalisé useLanguage** : Un hook qui simplifie l'utilisation du contexte et fournit la fonction de traduction `t()`.

4. **Composant LanguageSelector** : Un sélecteur de langue avec un design cohérent avec le thème de l'application.

5. **Intégration complète** : Tous les composants utilisent maintenant les traductions, permettant un changement de langue en temps réel.

**Code clé :**
```javascript
// Création du contexte
export const LanguageContext = createContext();

// Hook personnalisé
export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage doit être utilisé dans un LanguageProvider');
  }
  return context;
};

// Fonction de traduction
const t = (key) => {
  return translations[currentLanguage][key] || key;
};
```

**Difficultés rencontrées :**
- Organisation des traductions : Résolu en créant une structure claire avec des clés sémantiques.
- Gestion des erreurs dans le hook : Ajout de validation pour s'assurer que le contexte est utilisé correctement.

### Exercice 3 : Hooks Personnalisés ✅
#### Objectif : Créer des hooks réutilisables

- [x] 3.1 Créer le hook useDebounce
- [x] 3.2 Créer le hook useLocalStorage
- [x] 3.3 Documenter votre solution ici

**Solution implémentée :**

J'ai créé deux hooks personnalisés réutilisables et robustes :

1. **useDebounce** : Un hook qui retarde la mise à jour d'une valeur, parfait pour les recherches en temps réel.

2. **useLocalStorage** : Un hook qui synchronise automatiquement l'état d'un composant avec le localStorage du navigateur.

**useDebounce - Code clé :**
```javascript
const useDebounce = (value, delay) => {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => clearTimeout(handler);
  }, [value, delay]);

  return debouncedValue;
};
```

**useLocalStorage - Code clé :**
```javascript
const useLocalStorage = (key, initialValue) => {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(`Erreur lors de la lecture de la clé "${key}" depuis localStorage:`, error);
      return initialValue;
    }
  });

  const setValue = (value) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.error(`Erreur lors de la sauvegarde de la clé "${key}" dans localStorage:`, error);
    }
  };

  return [storedValue, setValue];
};
```

**Avantages de ces hooks :**
- **Réutilisabilité** : Peuvent être utilisés dans n'importe quel composant.
- **Robustesse** : Gestion d'erreurs et fallbacks appropriés.
- **Performance** : Optimisations pour éviter les re-renders inutiles.
- **API familière** : Même interface que `useState` pour `useLocalStorage`.

**Difficultés rencontrées :**
- Gestion des erreurs localStorage : Résolu en ajoutant des try-catch et des valeurs par défaut.
- Nettoyage des timers : Assuré que les timers sont correctement nettoyés pour éviter les fuites mémoire.

### Exercice 4 : Gestion Asynchrone et Pagination ✅
#### Objectif : Gérer le chargement et la pagination

- [x] 4.1 Ajouter le bouton de rechargement
- [x] 4.2 Implémenter la pagination
- [x] 4.3 Documenter votre solution ici

**Solution implémentée :**

J'ai implémenté un système complet de gestion asynchrone et de pagination :

1. **Bouton de rechargement** : Un bouton qui permet de recharger les données actuelles, avec un indicateur de chargement et un état désactivé pendant le chargement.

2. **Système de pagination complet** : Navigation entre pages avec boutons précédent/suivant, affichage des numéros de page, et indicateurs visuels de la page courante.

3. **Gestion d'état asynchrone** : États de chargement, d'erreur et de succès gérés proprement avec des indicateurs visuels appropriés.

4. **Persistance de la pagination** : La page courante est sauvegardée dans le localStorage via le hook `useLocalStorage`.

5. **Données mock** : Création d'un système de données mock pour simuler une API et tester toutes les fonctionnalités.

**Code clé pour la pagination :**
```javascript
// États de pagination
const [currentPage, setCurrentPage] = useState(1);
const [totalPages, setTotalPages] = useState(1);
const [totalProducts, setTotalProducts] = useState(0);

// Fonctions de navigation
const goToPage = (page) => {
  if (page >= 1 && page <= totalPages) {
    fetchProducts(page, debouncedSearchTerm);
  }
};

const nextPage = () => {
  if (currentPage < totalPages) {
    goToPage(currentPage + 1);
  }
};

const previousPage = () => {
  if (currentPage > 1) {
    goToPage(currentPage - 1);
  }
};
```

**Code clé pour le rechargement :**
```javascript
const reloadProducts = () => {
  fetchProducts(currentPage, debouncedSearchTerm);
};

// Dans le composant
<button 
  onClick={reloadProducts}
  className="btn btn-outline-primary btn-sm"
  disabled={loading}
>
  {loading ? (
    <span className="spinner-border spinner-border-sm me-2" role="status" />
  ) : (
    <i className="bi bi-arrow-clockwise me-2" />
  )}
  {t('reload')}
</button>
```

**Fonctionnalités avancées :**
- **Recherche avec pagination** : La recherche réinitialise automatiquement à la première page.
- **Indicateurs visuels** : Boutons désactivés quand approprié, indicateurs de chargement.
- **Responsive design** : Interface adaptée aux différentes tailles d'écran.
- **Accessibilité** : Labels appropriés et états désactivés pour les boutons.

**Difficultés rencontrées :**
- Synchronisation entre recherche et pagination : Résolu en réinitialisant la page lors d'une nouvelle recherche.
- Gestion des états de chargement : Implémentation d'états cohérents pour éviter les conditions de course.

## Captures d'écran

### Interface principale
![Interface principale](screenshots/main-interface.png)

### Recherche en temps réel
![Recherche en temps réel](screenshots/search-real-time.png)

### Changement de langue
![Changement de langue](screenshots/language-switch.png)

### Pagination
![Pagination](screenshots/pagination.png)

### Mode sombre
![Mode sombre](screenshots/dark-mode.png)

## Rendu

- Ajoutez l'URL de votre dépôt Github dans **Classroom** et envoyer la réponse dès le démarage de votre projet.
- Les push doivent se faire au fûr et à mesure que vous avancez dans votre projet.
- Le README.md doit être à jour avec vos réponses et captures d'écran. 
- Chaques exercice doit faire l'objet d'au moins un commit avec un message mentionnant le numéro de l'exercice.

## Structure du projet

```
src/
├── components/
│   ├── ProductSearch.js      # Recherche avec debounce
│   ├── ProductList.js        # Liste des produits avec pagination
│   ├── ThemeToggle.js        # Basculement du thème
│   └── LanguageSelector.js   # Sélecteur de langue
├── hooks/
│   ├── useDebounce.js        # Hook personnalisé pour le debounce
│   ├── useLocalStorage.js    # Hook personnalisé pour le localStorage
│   └── useProductSearch.js   # Hook principal pour la gestion des produits
├── contexts/
│   └── LanguageContext.js    # Contexte pour l'internationalisation
├── data/
│   └── mockProducts.js       # Données mock pour les tests
└── App.js                    # Composant principal avec tous les contextes
```

## Technologies utilisées

- **React 19** avec Hooks modernes
- **Bootstrap 5** pour le design responsive
- **Context API** pour la gestion d'état globale
- **Hooks personnalisés** pour la logique réutilisable
- **localStorage** pour la persistance des données
- **Debouncing** pour les performances de recherche