// Internationalization translations for Brunch Coordinator
export const translations = {
  en: {
    // Header
    appTitle: 'Brunch Coordinator',
    appDescription: 'Share what you\'re bringing and see what others have planned to avoid duplicates!',
    coordinatorBadge: 'Brunch Coordinator',
    
    // Language selector
    language: 'Language',
    selectLanguage: 'Select Language',
    
    // View options
    viewMode: 'View',
    cardView: 'Card View',
    listView: 'List View',
    
    // Form
    addItemTitle: 'Add Your Brunch Item',
    itemName: 'Item Name',
    itemNamePlaceholder: 'What are you bringing?',
    category: 'Category',
    categoryPlaceholder: 'Choose a category',
    dietaryLabels: 'Dietary Labels',
    description: 'Description',
    descriptionPlaceholder: 'Optional details about your dish',
    addButton: 'Add Item',
    addingButton: 'Adding...',
    
    // Categories
    categories: {
      appetizer: 'Appetizer',
      drinks: 'Drinks', 
      cheese: 'Cheese',
      bread: 'Bread',
      savory_pies: 'Savory pies, cakes or pizza',
      salad: 'Salad',
      dessert: 'Dessert',
      other: 'Other'
    },
    
    // Common dietary labels
    dietaryOptions: {
      halal: 'Halal',
      vegan: 'Vegan',
      vegetarian: 'Vegetarian',
      glutenFree: 'Gluten-free'
    },
    
    // Search and filters
    searchPlaceholder: 'Search items...',
    allCategories: 'All Categories',
    
    // Items list
    brunchItemsTitle: 'Brunch Items',
    broughtBy: 'Brought by',
    labels: 'Labels',
    
    // Messages
    requiredFields: 'Please fill in all required fields',
    itemAddedSuccess: 'Item added successfully!',
    itemAddedError: 'Failed to add item',
    deleteConfirm: 'Are you sure you want to delete this item?',
    deleteError: 'Failed to delete item',
    loadingItems: 'Loading items...',
    loadingLabels: 'Loading dietary labels...',
    noItemsFound: 'No items found. Be the first to add something!',
    errorLoading: 'Error loading data',
    permissionsNote: 'This might be a permissions issue. Please contact your administrator if the problem persists.',
    retry: 'Retry',
    
    // Actions
    delete: 'Delete this item',
    
    // Counts
    itemCount: 'item',
    itemsCount: 'items'
  },
  
  fr: {
    // Header
    appTitle: 'Coordinateur de Brunch',
    appDescription: 'Partagez ce que vous apportez et voyez ce que les autres ont prévu pour éviter les doublons !',
    coordinatorBadge: 'Coordinateur de Brunch',
    
    // Language selector
    language: 'Langue',
    selectLanguage: 'Choisir la langue',
    
    // View options
    viewMode: 'Affichage',
    cardView: 'Vue en cartes',
    listView: 'Vue en liste',
    
    // Form
    addItemTitle: 'Ajouter votre plat de brunch',
    itemName: 'Nom du plat',
    itemNamePlaceholder: 'Qu\'apportez-vous ?',
    category: 'Catégorie',
    categoryPlaceholder: 'Choisir une catégorie',
    dietaryLabels: 'Étiquettes alimentaires',
    description: 'Description',
    descriptionPlaceholder: 'Détails optionnels sur votre plat',
    addButton: 'Ajouter un plat',
    addingButton: 'Ajout...',
    
    // Categories
    categories: {
      appetizer: 'Apéritif',
      drinks: 'Boissons',
      cheese: 'Fromage', 
      bread: 'Pain',
      savory_pies: 'Tartes salées, gâteaux ou pizza',
      salad: 'Salade',
      dessert: 'Dessert',
      other: 'Autre'
    },
    
    // Common dietary labels
    dietaryOptions: {
      halal: 'Halal',
      vegan: 'Végétalien',
      vegetarian: 'Végétarien',
      glutenFree: 'Sans gluten'
    },
    
    // Search and filters
    searchPlaceholder: 'Rechercher des plats...',
    allCategories: 'Toutes les catégories',
    
    // Items list
    brunchItemsTitle: 'Plats de Brunch',
    broughtBy: 'Apporté par',
    labels: 'Étiquettes',
    
    // Messages
    requiredFields: 'Veuillez remplir tous les champs obligatoires',
    itemAddedSuccess: 'Plat ajouté avec succès !',
    itemAddedError: 'Échec de l\'ajout du plat',
    deleteConfirm: 'Êtes-vous sûr de vouloir supprimer ce plat ?',
    deleteError: 'Échec de la suppression du plat',
    loadingItems: 'Chargement des plats...',
    loadingLabels: 'Chargement des étiquettes alimentaires...',
    noItemsFound: 'Aucun plat trouvé. Soyez le premier à en ajouter un !',
    errorLoading: 'Erreur lors du chargement des données',
    permissionsNote: 'Il pourrait s\'agir d\'un problème de permissions. Veuillez contacter votre administrateur si le problème persiste.',
    retry: 'Réessayer',
    
    // Actions  
    delete: 'Supprimer ce plat',
    
    // Counts
    itemCount: 'plat',
    itemsCount: 'plats'
  }
};

// Translation utility hook
export const useTranslation = (language = 'en') => {
  const t = (key, params = {}) => {
    const keys = key.split('.');
    let value = translations[language];
    
    for (const k of keys) {
      value = value?.[k];
    }
    
    if (value === undefined) {
      // Fallback to English if translation not found
      value = translations.en;
      for (const k of keys) {
        value = value?.[k];
      }
    }
    
    // Replace parameters in the translation
    if (typeof value === 'string' && Object.keys(params).length > 0) {
      return value.replace(/\{\{(\w+)\}\}/g, (match, param) => params[param] || match);
    }
    
    return value || key;
  };
  
  return { t };
};

// Language detection and storage
export const getStoredLanguage = () => {
  try {
    return localStorage.getItem('brunch-app-language') || 'en';
  } catch (e) {
    return 'en';
  }
};

export const setStoredLanguage = (language) => {
  try {
    localStorage.setItem('brunch-app-language', language);
  } catch (e) {
    // Ignore storage errors
  }
};

export const getAvailableLanguages = () => [
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'fr', name: 'Français', flag: '🇫🇷' }
];

// Dietary label translation mapping
export const translateDietaryLabel = (labelName, language = 'en') => {
  const dietaryTranslations = {
    en: {
      'Halal': 'Halal',
      'Vegan': 'Vegan',
      'Vegetarian': 'Vegetarian',
      'Gluten-free': 'Gluten-free'
    },
    fr: {
      'Halal': 'Halal',
      'Vegan': 'Végétalien',
      'Vegetarian': 'Végétarien',
      'Gluten-free': 'Sans gluten'
    }
  };

  return dietaryTranslations[language]?.[labelName] || labelName;
};