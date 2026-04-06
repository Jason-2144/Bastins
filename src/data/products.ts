export interface Review {
  id: string;
  user: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  colors: string[];
  sizes: string[];
  images: string[];
  description: string;
  rating: number;
  reviews: Review[];
  isNew?: boolean;
  isTrending?: boolean;
}

export const products: Product[] = [
  {
    id: '1',
    name: 'Neon Cyberpunk Tee',
    price: 35,
    category: 'Graphic',
    colors: ['#000000', '#ffffff', '#ff00ff'],
    sizes: ['S', 'M', 'L', 'XL'],
    images: [
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1529374255404-311a2a4f1fd9?auto=format&fit=crop&q=80&w=600'
    ],
    description: 'Step into the future with this neon-infused cyberpunk graphic tee. Made from 100% organic cotton for maximum comfort and breathability.',
    rating: 4.8,
    isTrending: true,
    reviews: [
      { id: 'r1', user: 'Alex M.', rating: 5, comment: 'Sick design! Fits perfectly.', date: '2023-10-12' },
      { id: 'r2', user: 'Sam K.', rating: 4, comment: 'Love the colors, slightly loose fit.', date: '2023-10-15' }
    ]
  },
  {
    id: '2',
    name: 'Minimalist Logo T-Shirt',
    price: 25,
    category: 'Basic',
    colors: ['#ffffff', '#000000', '#f3f4f6'],
    sizes: ['S', 'M', 'L'],
    images: [
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&q=80&w=600'
    ],
    description: 'Keep it simple. Our signature minimalist logo tee is a wardrobe essential. Premium heavyweight cotton.',
    rating: 4.5,
    isNew: true,
    reviews: [
      { id: 'r3', user: 'Jordan P.', rating: 5, comment: 'Best basic tee I own.', date: '2023-11-02' }
    ]
  },
  {
    id: '3',
    name: 'Vintage Wash Oversized',
    price: 40,
    category: 'Oversized',
    colors: ['#4b5563', '#78716c', '#000000'],
    sizes: ['M', 'L', 'XL'],
    images: [
      'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1618517351616-38fb9c5210c6?auto=format&fit=crop&q=80&w=600'
    ],
    description: 'That perfect worn-in feel from day one. Acid-washed oversized fit with dropped shoulders.',
    rating: 4.9,
    isTrending: true,
    reviews: [
      { id: 'r4', user: 'Taylor R.', rating: 5, comment: 'The wash is incredible.', date: '2023-09-28' }
    ]
  },
  {
    id: '4',
    name: 'Pastel Dream Tie-Dye',
    price: 32,
    category: 'Tie-Dye',
    colors: ['#fbcfe8', '#bfdbfe', '#bbf7d0'],
    sizes: ['S', 'M', 'L', 'XL'],
    images: [
      'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?auto=format&fit=crop&q=80&w=600'
    ],
    description: 'Hand-dyed pastel tee. Each piece is unique. Soft, lightweight, and perfect for summer.',
    rating: 4.2,
    reviews: [
      { id: 'r5', user: 'Casey W.', rating: 4, comment: 'Cute colors, runs a bit small.', date: '2023-08-14' }
    ]
  },
  {
    id: '5',
    name: 'Tokyo Drift Long Sleeve',
    price: 45,
    category: 'Graphic',
    colors: ['#000000', '#ffffff'],
    sizes: ['M', 'L', 'XL'],
    images: [
      'https://images.unsplash.com/photo-1618453292459-53424b60bbcc?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1503341504253-dff4815485f1?auto=format&fit=crop&q=80&w=600'
    ],
    description: 'Streetwear inspired by Tokyo nightscapes. Heavyweight long sleeve with sleeve prints.',
    rating: 4.7,
    isNew: true,
    reviews: [
      { id: 'r6', user: 'Riley B.', rating: 5, comment: 'The sleeve details are fire.', date: '2023-11-10' }
    ]
  },
  {
    id: '6',
    name: 'Eco-Friendly Hemp Tee',
    price: 38,
    category: 'Basic',
    colors: ['#d1d5db', '#a3e635', '#fcd34d'],
    sizes: ['S', 'M', 'L'],
    images: [
      'https://images.unsplash.com/photo-1527719327859-c6ce80353573?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1581655353564-df123a1eb820?auto=format&fit=crop&q=80&w=600'
    ],
    description: 'Sustainable style. Made from a blend of organic cotton and hemp for durability and a unique texture.',
    rating: 4.6,
    reviews: [
      { id: 'r7', user: 'Morgan F.', rating: 5, comment: 'Feels great and good for the planet.', date: '2023-07-22' }
    ]
  }
];
