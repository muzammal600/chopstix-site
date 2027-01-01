import { Dish, Review, StoryChapter } from '../types';

export const CHEF_WOK_IMAGE = '/src/assets/images/gallery_wok_fire_chef_1798784200819.jpg';
export const HERO_PRAWN_NOODLE_IMAGE = '/src/assets/images/hero_prawn_noodle_bowl_1798797442266.jpg';

export const SIGNATURE_DISHES: Dish[] = [
  {
    id: 'chicken-chow-mein',
    name: 'Chicken Chow Mein',
    shortName: 'Chow Mein',
    category: 'Noodles & Rice',
    price: 14.95,
    description: 'Wok-tossed egg noodles with seared chicken, crisp broccoli, red bell peppers, and sesame soy glaze.',
    fullDescription:
      'Hand-pulled style egg noodles flash-seared in a blazing carbon-steel wok for authentic smoky wok-hei aroma. Tossed with marinated chicken breast strips, sweet red bell peppers, tender broccoli florets, fresh scallions, toasted sesame seeds, and our aged double-fermented soy reduction.',
    image: '/src/assets/images/dish_chicken_chow_mein_1798784196784.jpg',
    spiceLevel: 'Mild',
    prepTime: '18 min',
    servingSize: 'Serves 1–2',
    calories: '620 kcal',
    popular: true,
    ingredients: ['Egg noodles', 'Free-range chicken', 'Broccoli', 'Red bell pepper', 'Scallions', 'Toasted sesame', 'Aged soy glaze'],
  },
  {
    id: 'chicken-fried-rice',
    name: 'Chicken Fried Rice',
    shortName: 'Fried Rice',
    category: 'Noodles & Rice',
    price: 13.50,
    description: 'Fluffy jasmine rice seared over high flame with golden chicken, egg ribbons, peas, and carrots.',
    fullDescription:
      'Chilled overnight long-grain jasmine rice tossed rapidly over 40,000 BTU flames until every grain dances separately. Finished with seared diced chicken, golden farm egg ribbons, sweet garden peas, tender carrots, crushed garlic, white pepper, and crisp green onions.',
    image: '/src/assets/images/dish_chicken_fried_rice_1798784198632.jpg',
    spiceLevel: 'Mild',
    prepTime: '15 min',
    servingSize: 'Serves 1–2',
    calories: '590 kcal',
    popular: true,
    ingredients: ['Jasmine rice', 'Seared chicken', 'Farm egg', 'Green peas', 'Carrots', 'Scallions', 'White pepper'],
  },
  {
    id: 'chicken-manchurian',
    name: 'Chicken Manchurian',
    shortName: 'Manchurian',
    category: 'Mains',
    price: 16.50,
    description: 'Crispy golden chicken glazed in bold crimson garlic-ginger chili sauce with spring onions.',
    fullDescription:
      'Double-crisped boneless chicken morsels coated lightly and wok-tossed in our signature glossy red reduction of crushed garlic, fresh ginger, roasted red chilies, Shaoxing rice wine, and dark vinegar. Finished with toasted white sesame seeds and fresh scallion rings.',
    image: '/src/assets/images/dish_chicken_manchurian_1798784200928.jpg',
    spiceLevel: 'Spicy',
    prepTime: '20 min',
    servingSize: 'Serves 2',
    calories: '680 kcal',
    popular: true,
    ingredients: ['Crispy chicken', 'Roasted garlic', 'Fresh ginger', 'Red chili glaze', 'Scallions', 'Sesame seeds'],
  },
  {
    id: 'chinese-dumplings',
    name: 'Chinese Dumplings',
    shortName: 'Dumplings',
    category: 'Dumplings & Soup',
    price: 11.95,
    description: 'Six hand-pleated steamed dumplings in a bamboo basket with ginger, napa cabbage, and chili soy dip.',
    fullDescription:
      'Hand-rolled thin wheat wrappers stuffed fresh every morning with juicy minced chicken, crisp napa cabbage, chives, grated ginger, and toasted sesame oil. Steamed gently to order over fragrant napa leaf inside a natural woven bamboo basket and served with house chili crisp black vinegar dip.',
    image: '/src/assets/images/dish_chinese_dumplings_1798784200763.jpg',
    spiceLevel: 'Mild',
    prepTime: '16 min',
    servingSize: '6 pieces',
    calories: '380 kcal',
    popular: true,
    ingredients: ['Hand-rolled wrapper', 'Minced chicken', 'Napa cabbage', 'Ginger & chives', 'Sesame oil', 'Chili soy dip'],
  },
  {
    id: 'hot-sour-soup',
    name: 'Hot & Sour Soup',
    shortName: 'Hot & Sour Soup',
    category: 'Dumplings & Soup',
    price: 9.50,
    description: 'Velvety amber-red broth simmered with silky tofu, shiitake mushrooms, bamboo shoots, and chili oil.',
    fullDescription:
      'A deeply aromatic comfort classic slow-simmered in rich stock and balanced with sharp Chinkiang black vinegar, cracked white pepper, and vibrant house chili oil. Loaded with hand-cut silky tofu ribbons, earthy sliced shiitake mushrooms, crisp bamboo shoots, egg ribbons, and bright chopped scallions.',
    image: '/src/assets/images/dish_hot_sour_soup_1798784200258.jpg',
    spiceLevel: 'Medium',
    prepTime: '12 min',
    servingSize: 'Large bowl',
    calories: '240 kcal',
    popular: true,
    ingredients: ['Shiitake mushrooms', 'Silky tofu', 'Bamboo shoots', 'Egg ribbons', 'Black vinegar', 'Chili oil', 'Scallions'],
  },
];

export const CUSTOMER_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    name: 'Elena Richardson',
    role: 'Local Food Writer',
    dishOrdered: 'Chicken Chow Mein',
    rating: 5,
    date: '2 weeks ago',
    comment:
      'You can actually taste the high-flame wok-hei aroma the moment you open the box. The noodles stay springy and glossy without ever feeling oily — easily the cleanest Chow Mein in the city.',
  },
  {
    id: 'rev-2',
    name: 'Marcus Chen',
    role: 'Regular Diner',
    dishOrdered: 'Chinese Dumplings',
    rating: 5,
    date: '1 month ago',
    comment:
      'The hand-pleated wrappers are remarkably thin yet hold every drop of savory broth. Paired with their roasted chili crisp black vinegar dip, these dumplings rival our family visits to Shanghai.',
  },
  {
    id: 'rev-3',
    name: 'Priya Nair',
    role: 'Verified Delivery Order',
    dishOrdered: 'Chicken Manchurian',
    rating: 5,
    date: '3 weeks ago',
    comment:
      'Ordered on a rainy Friday expecting lukewarm takeout and it arrived in 24 minutes piping hot. The Chicken Manchurian glaze hit that rare balance of crispy, tangy, garlicky, and bright heat.',
  },
  {
    id: 'rev-4',
    name: 'David Morales',
    role: 'Chef & Hospitality Consultant',
    dishOrdered: 'Hot & Sour Soup',
    rating: 5,
    date: '2 months ago',
    comment:
      'Balancing vinegar sharpness and white pepper warmth is the true test of a Chinese kitchen. CHOPSTIX nails it completely — silky tofu, fresh shiitake slices, and zero shortcuts.',
  },
];

export const STORY_CHAPTERS: StoryChapter[] = [
  {
    id: 'ch-1',
    title: 'High-Flame Wok Craft',
    caption: 'Every order hits seasoned carbon steel over roaring flames for authentic smoky wok-hei.',
    image: CHEF_WOK_IMAGE,
    durationMs: 4500,
  },
  {
    id: 'ch-2',
    title: 'Hand-Tossed Chow Mein',
    caption: 'Springy egg noodles glazed in double-fermented soy, crisp bell peppers, and seared chicken.',
    image: '/src/assets/images/dish_chicken_chow_mein_1798784196784.jpg',
    durationMs: 4000,
  },
  {
    id: 'ch-3',
    title: 'Bold Crimson Glazes',
    caption: 'Double-crisped Chicken Manchurian tossed with crushed garlic, ginger, and toasted sesame.',
    image: '/src/assets/images/dish_chicken_manchurian_1798784200928.jpg',
    durationMs: 4000,
  },
  {
    id: 'ch-4',
    title: 'Pleated Fresh Every Morning',
    caption: 'Bamboo-steamed dumplings made by hand daily and served with house chili crisp vinegar.',
    image: '/src/assets/images/dish_chinese_dumplings_1798784200763.jpg',
    durationMs: 4000,
  },
];

export const FREE_DELIVERY_THRESHOLD = 20;
export const STANDARD_DELIVERY_FEE = 3.99;
export const TAX_RATE = 0.08;
