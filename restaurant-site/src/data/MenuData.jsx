import chickenJollof from '../assets/chickenjollof.jpg';
import vegetableSoup from '../assets/vegetablesoup.jpg';
import grilledFish from '../assets/grilledfish.jpg';
import akara from '../assets/akara.jpg';
import zobo from '../assets/zobo.jpg';
import fruitSalad from '../assets/fruitsalad.jpg';
import grilledChips from '../assets/grilledchips.jpg';

const menuData = [
  {
    id: 1,
    name: 'Jollof Rice with Grilled Chicken',
    category: 'Mains',
    price: '₦4,500',
    src: chickenJollof,
    description:
      'Smoky party-style jollof rice served with spicy grilled chicken and fried plantain.',
  },
  {
    id: 2,
    name: 'vegetable soup and pounded yam',
    category: 'Mains',
    price: '₦5,000',
    src: vegetableSoup,
    description:
      'Rich vegetable soup cooked with assorted meats and served with soft poundo yam.',
  },
  {
    id: 3,
    name: 'Grilled fish',
    category: 'Starters',
    price: '₦3,200',
    src: grilledFish,
    description:
      'Tender goat meat tossed in spicy pepper sauce, perfect for a quick bite.',
  },
  {
    id: 4,
    name: 'Akara',
    category: 'Starters',
    price: '₦2,500',
    src:akara,
    description:
      'Grilled beef suya sticks coated with yaji spice mix and served with onions & tomatoes.',
  },
  {
    id: 5,
    name: 'Zobo Cocktail',
    category: 'Drinks',
    price: '₦1,800',
    src: zobo,
    description:
      'Refreshing hibiscus drink infused with pineapple, ginger, and a splash of lime.',
  },
  {
    id: 6,
    name: 'Fruit salad',
    category: 'Drinks',
    price: '₦2,000',
    src:fruitSalad,
    description: 'fruit salad.',
  },
  {
    id: 7,
    name: 'grilled chips',
    category: 'Desserts',
    price: '₦1,500',
    src: grilledChips,
    description:
      'Golden-brown puff-puffs served with a rich chocolate dipping sauce.',
  },
];

export default menuData;
