export const CATEGORIES = [
  { id: 'all', label: 'All Products' },
  { id: 'dehydrated-vegetables', label: 'Dehydrated Vegetables' },
  { id: 'spices', label: 'Spices' },
  { id: 'organic-botanicals', label: 'Organic Botanicals' },
  { id: 'millet', label: 'Millet' }
];

export const PRODUCTS = [
  {
    id: 'prod-001',
    slug: 'tomato-powder',
    name: 'Tomato Powder',
    category: 'dehydrated-vegetables',
    shortDescription: 'Premium spray-dried & sun-milled tomato powder.',
    description: 'High-quality spray-dried and sun-milled tomato powder engineered for global food manufacturing. Delivers rich color and authentic flavor with exceptional shelf life.',
    image: '/products/tomato.jpg',
    gallery: ['/products/tomato.jpg'],
    specifications: [
      { label: 'Purity', value: '99.2%' },
      { label: 'Form', value: 'Fine Powder' },
      { label: 'Moisture', value: '< 5%' }
    ],
    applications: ['Soups & Sauces', 'Seasonings', 'Ready-to-eat meals'],
    certifications: ['ISO 22000', 'FSSAI', 'APEDA'],
    status: 'In Stock'
  },
  {
    id: 'prod-002',
    slug: 'moringa-powder',
    name: 'Moringa Powder',
    category: 'organic-botanicals',
    shortDescription: 'Nutrient-rich organic moringa leaf powder.',
    description: 'Harvested and processed under ultra-hygienic standards to preserve maximum nutritional value. Ideal for nutraceutical and health food applications.',
    image: '/products/moringa.jpg',
    gallery: ['/products/moringa.jpg'],
    specifications: [
      { label: 'Grade', value: 'Organic Certified' },
      { label: 'Form', value: 'Fine Powder' },
      { label: 'Color', value: 'Vibrant Green' }
    ],
    applications: ['Health Supplements', 'Smoothie Blends', 'Teas'],
    certifications: ['Organic', 'ISO 22000', 'FSSAI'],
    status: 'In Stock'
  },
  {
    id: 'prod-003',
    slug: 'turmeric-powder',
    name: 'Turmeric Powder',
    category: 'spices',
    shortDescription: 'Pure Indian turmeric with vibrant natural golden color.',
    description: 'Premium turmeric powder featuring high active curcumin content. Sourced directly from premier growing regions in India for robust flavor and maximum health benefits.',
    image: '/products/turmeric.jpg',
    gallery: ['/products/turmeric.jpg'],
    specifications: [
      { label: 'Curcumin', value: '5%+' },
      { label: 'Origin', value: 'India' },
      { label: 'Form', value: 'Ground Powder' }
    ],
    applications: ['Culinary Spice', 'Natural Food Coloring', 'Ayurvedic formulations'],
    certifications: ['APEDA', 'FSSAI'],
    status: 'In Stock'
  },
  {
    id: 'prod-004',
    slug: 'beetroot-powder',
    name: 'Beetroot Powder',
    category: 'dehydrated-vegetables',
    shortDescription: 'Fresh cold-milled beetroot powder rich in natural nitrates.',
    description: 'Carefully cold-milled to retain its vibrant natural color and dense nutritional profile. Perfect for the food, beverage, and nutraceutical industries.',
    image: '/products/beetroot.jpg',
    gallery: ['/products/beetroot.jpg'],
    specifications: [
      { label: 'Processing', value: 'Cold-milled' },
      { label: 'Solubility', value: 'High' }
    ],
    applications: ['Natural Coloring', 'Sports Nutrition', 'Baking'],
    certifications: ['ISO 22000', 'FSSAI'],
    status: 'In Stock'
  },
  {
    id: 'prod-005',
    slug: 'onion-powder',
    name: 'Onion Powder',
    category: 'dehydrated-vegetables',
    shortDescription: 'Finely processed dehydrated onion offering concentrated aroma.',
    description: 'Dehydrated at precise temperatures to capture the pungent, sweet flavor of fresh onions. Offers excellent shelf life and consistent flavor profiling.',
    image: '/products/onion.jpg',
    gallery: ['/products/onion.jpg'],
    specifications: [
      { label: 'Type', value: 'Dehydrated White/Red' },
      { label: 'Moisture', value: '< 6%' }
    ],
    applications: ['Spice Blends', 'Meat Processing', 'Snack Seasonings'],
    certifications: ['APEDA', 'FSSAI'],
    status: 'In Stock'
  },
  {
    id: 'prod-006',
    slug: 'garlic-powder',
    name: 'Garlic Powder',
    category: 'dehydrated-vegetables',
    shortDescription: 'Aromatic allicin-rich garlic powder for international export.',
    description: 'Processed strictly to meet international export specifications. Delivers a robust, pungent garlic profile ideal for large-scale food manufacturing.',
    image: '/products/garlic.jpg',
    gallery: ['/products/garlic.jpg'],
    specifications: [
      { label: 'Profile', value: 'Allicin-rich' },
      { label: 'Form', value: 'Free-flowing powder' }
    ],
    applications: ['Marinades', 'Sauces', 'Dry Rubs'],
    certifications: ['ISO 22000', 'APEDA'],
    status: 'In Stock'
  },
  {
    id: 'prod-007',
    slug: 'premium-export-millet',
    name: 'Premium Export Millet',
    category: 'millet',
    shortDescription: '[Data pending] High-grade export quality millet varieties.',
    description: '[Placeholder description] Dasa Exports provides premium, thoroughly cleaned and graded millet varieties suited for global human consumption and industrial food processing.',
    image: '/products/catalog-banner.jpg', 
    gallery: ['/products/catalog-banner.jpg'],
    specifications: [
      { label: 'Purity', value: '[Value %]' },
      { label: 'Moisture', value: '[Value %]' },
      { label: 'Admixture', value: '[Value %]' }
    ],
    applications: ['Health Foods', 'Baking Flours', 'Ready-to-eat cereals'],
    certifications: ['APEDA', 'FSSAI'],
    status: 'In Stock'
  }
];
