import React from 'react'
import Butter from '../../assets/butter.png'
import Strawberry from '../../assets/strawberry.png'
import Eggs from '../../assets/eggs.png'
import Cabbage from '../../assets/cabbage.png'
import Eggplant from '../../assets/eggplant.png'
import Shrimp from '../../assets/shrimp.png'
import Kiwi from '../../assets/kiwi.png'
import Capsicum from '../../assets/capsicum.png'
import Broccoli from '../../assets/broccoli.png'
import Yogurt from '../../assets/yogurt.png'
import Beef from '../../assets/beef.png'
import ChickenBreast from '../../assets/chicken-breast.png'
import Kale from '../../assets/kale.png'
import Cheese from '../../assets/cheese.png'
import CondensedMilk from '../../assets/condensed-milk.png'
import Salmon from '../../assets/salmon.png'
import Banana from '../../assets/banana.png'
import Milk from '../../assets/milk.png'
import Pineapple from '../../assets/pineapple.png'
import Tofu from '../../assets/tofu.png'
import Tilapia from '../../assets/tilapia.png'
import SliceCheese from '../../assets/slice-cheese.png'
import RicottaCheese from '../../assets/ricotta-cheese.png'
import Grapes from '../../assets/grapes.png'
import Lettuce from '../../assets/lettuce.png'


const products = [
  {
    id: 1,
    name: 'Strawberry',
    price: 350, // Per pack/box
    category: 'Fruits',
    image: Strawberry
  },
  {
    id: 2,
    name: 'Butter',
    price: 280, // 200g block
    category: 'Dairy',
    image: Butter
  },
  {
    id: 3,
    name: 'Eggs',
    price: 320, // Per dozen
    category: 'Dairy',
    image: Eggs
  },
  {
    id: 4,
    name: 'Cabbage',
    price: 120, // Per kg
    category: 'Vegetables',
    image: Cabbage
  },
  {
    id: 5,
    name: 'Eggplant',
    price: 140, // Per kg
    category: 'Vegetables',
    image: Eggplant
  },
  {
    id: 6,
    name: 'Shrimp',
    price: 1450, // Per kg
    category: 'SeaFood',
    image: Shrimp
  },
  {
    id: 7,
    name: 'Kiwi',
    price: 450, // Per box/pack
    category: 'Fruits',
    image: Kiwi
  },
  {
    id: 8,
    name: 'Green Capsicum',
    price: 180, // Per kg
    category: 'Vegetables',
    image: Capsicum
  },
  {
    id: 9,
    name: 'Broccoli',
    price: 400, // Per kg (exotic vegetable rate)
    category: 'Vegetables',
    image: Broccoli
  },
  {
    id: 10,
    name: 'Yogurt',
    price: 160, // 500g pack
    category: 'Dairy',
    image: Yogurt
  },
  {
    id: 11,
    name: 'Beef',
    price: 950, // Per kg (boneless/premium)
    category: 'Meat',
    image: Beef
  },
  {
    id: 12,
    name: 'Chicken Breast',
    price: 750, // Per kg
    category: 'Meat',
    image: ChickenBreast
  },
  {
    id: 13,
    name: 'Kale Leaves',
    price: 250, // Per bunch (premium salad item)
    category: 'Vegetables',
    image: Kale
  },
  {
    id: 14,
    name: 'Mozzarella Cheese',
    price: 650, // 200g-250g pack
    category: 'Dairy',
    image: Cheese
  },
  {
    id: 15,
    name: 'Condensed Milk',
    price: 390, // Standard tin pack
    category: 'Dairy',
    image: CondensedMilk
  },
  {
    id: 16,
    name: 'Salmon Filet',
    price: 3200, // Imported premium rate per kg
    category: 'SeaFood',
    image: Salmon
  },
  {
    id: 17,
    name: 'Banana',
    price: 180, // Per dozen
    category: 'Fruits',
    image: Banana
  },
  {
    id: 18,
    name: 'Milk Bottle (3L)',
    price: 780, // Clean multi-liter packaged rate
    category: 'Dairy',
    image: Milk
  },
  {
    id: 19,
    name: 'PineApple',
    price: 350, // Per piece
    category: 'Fruits',
    image: Pineapple
  },
  {
    id: 20,
    name: 'Tofu Cubes',
    price: 480, // Per pack
    category: 'Dairy',
    image: Tofu
  },
  {
    id: 21,
    name: 'Tilapia Fish',
    price: 650, // Per kg local river fish
    category: 'SeaFood',
    image: Tilapia
  },
  {
    id: 22,
    name: 'Slice Cheese',
    price: 420, // Standard 10-slice pack
    category: 'Dairy',
    image: SliceCheese
  },
  {
    id: 23,
    name: 'Ricotta Cheese',
    price: 850, // Premium/imported specialty cheese
    category: 'Dairy',
    image: RicottaCheese
  },
  {
    id: 24,
    name: 'Grapes',
    price: 280, // Per kg standard seasonal rate
    category: 'Fruits',
    image: Grapes
  },
  {
    id: 25,
    name: 'Lettuce Leaf',
    price: 150, // Per bundle/pack
    category: 'Vegetables',
    image: Lettuce
  }
];

export default products
