// Données mock pour simuler l'API
export const mockProducts = [
  {
    id: 1,
    title: "iPhone 15 Pro",
    description: "Le dernier smartphone Apple avec des fonctionnalités avancées et une caméra professionnelle.",
    price: 1199,
    thumbnail: "https://via.placeholder.com/300x200/007AFF/FFFFFF?text=iPhone+15+Pro"
  },
  {
    id: 2,
    title: "MacBook Air M2",
    description: "Ordinateur portable ultra-léger avec la puce M2 d'Apple pour des performances exceptionnelles.",
    price: 1299,
    thumbnail: "https://via.placeholder.com/300x200/34C759/FFFFFF?text=MacBook+Air+M2"
  },
  {
    id: 3,
    title: "iPad Pro",
    description: "Tablette professionnelle avec écran Liquid Retina et support Apple Pencil.",
    price: 799,
    thumbnail: "https://via.placeholder.com/300x200/FF9500/FFFFFF?text=iPad+Pro"
  },
  {
    id: 4,
    title: "AirPods Pro",
    description: "Écouteurs sans fil avec réduction de bruit active et audio spatial.",
    price: 249,
    thumbnail: "https://via.placeholder.com/300x200/FF2D92/FFFFFF?text=AirPods+Pro"
  },
  {
    id: 5,
    title: "Apple Watch Series 9",
    description: "Montre connectée avec suivi de santé avancé et notifications intelligentes.",
    price: 399,
    thumbnail: "https://via.placeholder.com/300x200/FF3B30/FFFFFF?text=Apple+Watch"
  },
  {
    id: 6,
    title: "iMac 24\"",
    description: "Ordinateur tout-en-un avec écran Retina 4.5K et puce M1.",
    price: 1299,
    thumbnail: "https://via.placeholder.com/300x200/5856D6/FFFFFF?text=iMac+24"
  },
  {
    id: 7,
    title: "Mac mini",
    description: "Ordinateur de bureau compact et puissant pour les professionnels.",
    price: 599,
    thumbnail: "https://via.placeholder.com/300x200/FF9500/FFFFFF?text=Mac+mini"
  },
  {
    id: 8,
    title: "HomePod mini",
    description: "Haut-parleur intelligent avec assistant Siri et audio de qualité.",
    price: 99,
    thumbnail: "https://via.placeholder.com/300x200/FF2D92/FFFFFF?text=HomePod+mini"
  },
  {
    id: 9,
    title: "Magic Keyboard",
    description: "Clavier sans fil avec design minimaliste et touches rétroéclairées.",
    price: 99,
    thumbnail: "https://via.placeholder.com/300x200/007AFF/FFFFFF?text=Magic+Keyboard"
  },
  {
    id: 10,
    title: "Magic Mouse",
    description: "Souris sans fil avec surface tactile et design ergonomique.",
    price: 79,
    thumbnail: "https://via.placeholder.com/300x200/34C759/FFFFFF?text=Magic+Mouse"
  },
  {
    id: 11,
    title: "Studio Display",
    description: "Écran 27\" avec résolution 5K et caméra Center Stage.",
    price: 1599,
    thumbnail: "https://via.placeholder.com/300x200/5856D6/FFFFFF?text=Studio+Display"
  },
  {
    id: 12,
    title: "Pro Display XDR",
    description: "Écran professionnel avec résolution 6K et technologie HDR.",
    price: 4999,
    thumbnail: "https://via.placeholder.com/300x200/FF3B30/FFFFFF?text=Pro+Display+XDR"
  }
];

// Fonction pour simuler une API avec délai
export const fetchMockProducts = async (searchTerm = '', page = 1, limit = 6) => {
  // Simuler un délai réseau
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  let filteredProducts = mockProducts;
  
  // Filtrer par terme de recherche
  if (searchTerm) {
    filteredProducts = mockProducts.filter(product =>
      product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }
  
  // Calculer la pagination
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;
  const paginatedProducts = filteredProducts.slice(startIndex, endIndex);
  
  return {
    products: paginatedProducts,
    total: filteredProducts.length,
    page,
    limit,
    totalPages: Math.ceil(filteredProducts.length / limit)
  };
};
