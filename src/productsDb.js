// src/products.js

// This array acts as your database. Every product is an "object" inside this array.
const productsDB = [
  // src/productsDb.js

  // ================== BINGE BOWLS ==================
  // src/productsDb.js

  // ================== BINGE BOWLS ==================
  {
    id: "binge-1",
    name: "Binge Bowls",
    restaurant: "Binge Bowls",
    category: "Healthy Food",
    price: 204,
    originalPrice: null,
    image: "src/images/binge bowl.jpeg",
    description: "From 20 min • $$$ • Healthy Food",
    rating: "3.9",
    reviewCount: "(15)",
    deliveryFee: "From Rs.204 with Saver",
    shop: "Time out (Jinah Avenue)",
    minOrder: "Rs. 200"
  },
  {
    id: "binge-2",
    name: "Tropical Fruit Bowl",
    restaurant: "Binge Bowls",
    category: "Healthy Food",
    price: 250,
    originalPrice: 300,
    image: "src/images/binge bowl.jpeg",
    description: "Fresh mango, pineapple, banana, and chia seeds topped with granola.",
    rating: "4.5",
    reviewCount: "(50+)",
    deliveryFee: "From Rs.204 with Saver",
    shop: "Time out (Jinah Avenue)",  
    minOrder: "Rs. 200"
  },
  {
    id: "binge-3",
    name: "Berry Almond Bowl",
    restaurant: "Binge Bowls",
    category: "Healthy Food",
    price: 230,
    originalPrice: 280,
    image: "src/images/binge bowl.jpeg",
    description: "Mixed berries, almond flakes, coconut milk, and a drizzle of honey.",
    rating: "4.6",
    reviewCount: "(30+)",
    deliveryFee: "From Rs.204 with Saver",
    shop: "Time out (Jinah Avenue)",
    minOrder: "Rs. 200"
  },
  {
    id: "binge-4",
    name: "Green Detox Bowl",
    restaurant: "Binge Bowls",
    category: "Healthy Food",
    price: 320,
    originalPrice: 400,
    image: "src/images/binge bowl.jpeg",
    description: "Kale, cucumber, green apple, ginger, and lemon packed with superfoods.",
    rating: "4.7",
    reviewCount: "(25+)",
    deliveryFee: "From Rs.204 with Saver",
    shop: "Time out (Jinah Avenue)",
    minOrder: "Rs. 200"
  },
  {
    id: "binge-5",
    name: "Acai Berry Bowl",
    restaurant: "Binge Bowls",
    category: "Healthy Food",
    price: 380,
    originalPrice: 450,
    image: "src/images/binge bowl.jpeg",
    description: "Acai puree topped with banana, granola, coconut flakes, and berries.",
    rating: "4.9",
    reviewCount: "(80+)",
    deliveryFee: "From Rs.204 with Saver",
    shop: "Time out (Jinah Avenue)",
    minOrder: "Rs. 200"
  },
  {
    id: "binge-6",
    name: "Spicy Chicken Bowl",
    restaurant: "Binge Bowls",
    category: "Healthy Food",
    price: 410,
    originalPrice: 480,
    image: "src/images/binge bowl.jpeg",
    description: "Grilled chicken, brown rice, black beans, and salsa with a spicy kick.",
    rating: "4.4",
    reviewCount: "(40+)",
    deliveryFee: "From Rs.204 with Saver",
    shop: "Kiani Mart",
    minOrder: "Rs. 200"
  },
  {
    id: "binge-7",
    name: "Mango Tango Bowl",
    restaurant: "Binge Bowls",
    category: "Healthy Food",
    price: 270,
    originalPrice: 320,
    image: "src/images/binge bowl.jpeg",
    description: "Sweet mango chunks, creamy yogurt, fresh mint, and a touch of honey.",
    rating: "4.8",
    reviewCount: "(60+)",
    shop: "Time out (Jinah Avenue)",
    deliveryFee: "From Rs.204 with Saver",
    minOrder: "Rs. 200"
  },

  // ================== SUBWAY ==================
  {
    id: "subway-1",
    name: "Subway – F8",
    restaurant: "Subway",
    category: "Sandwiches",
    price: 134,
    originalPrice: null,
    image: "src/images/Subway-Sandwiches.webp",
    description: "From 5 min • $$ • Sandwiches",
    rating: "4.9",
    reviewCount: "(5000+)",
    deliveryFee: "From Rs.134 with Saver",
    minOrder: "Rs. 134",
    shop: "Kiani Mart",
    offer: "Upto 35% Off"
  },
  {
    id: "subway-2",
    name: "Veggie Delite",
    restaurant: "Subway",
    category: "Sandwiches",
    price: 250,
    originalPrice: 300,
    image: "src/images/Subway-Sandwiches.webp",
    description: "Fresh lettuce, tomatoes, cucumbers, green peppers, and onions with your choice of sauce.",
    rating: "4.8",
    reviewCount: "(3000+)",
    deliveryFee: "From Rs.134 with Saver",
    shop: "Time out (Jinah Avenue)",
    minOrder: "Rs. 250"
  },
  {
    id: "subway-3",
    name: "Spicy Italian",
    restaurant: "Subway",
    category: "Sandwiches",
    price: 350,
    originalPrice: 400,
    image: "src/images/Subway-Sandwiches.webp",
    description: "Pepperoni and salami with zesty sweet onion teriyaki sauce.",
    rating: "4.7",
    reviewCount: "(2000+)",
    deliveryFee: "From Rs.134 with Saver",
    shop: "Time out (Jinah Avenue)",
    minOrder: "Rs. 350"
  },
  {
    id: "subway-4",
    name: "Chicken Teriyaki",
    restaurant: "Subway",
    category: "Sandwiches",
    price: 320,
    originalPrice: 380,
    image: "src/images/Subway-Sandwiches.webp",
    description: "Tender chicken strips with sweet onion teriyaki sauce and fresh veg.",
    rating: "4.9",
    reviewCount: "(4000+)",
    deliveryFee: "From Rs.134 with Saver",
    shop: "Family Cash & Carry G-10 M",
    minOrder: "Rs. 320"
  },
  {
    id: "subway-5",
    name: "Meatball Marinara",
    restaurant: "Subway",
    category: "Sandwiches",
    price: 400,
    originalPrice: 460,
    image: "src/images/Subway-Sandwiches.webp",
    description: "Juicy Italian-style meatballs drenched in marinara sauce with melted cheese.",
    rating: "4.6",
    reviewCount: "(2500+)",
    deliveryFee: "From Rs.134 with Saver",
    shop: "Time out (Jinah Avenue)",
    minOrder: "Rs. 400"
  },
  {
    id: "subway-6",
    name: "Tuna Salad",
    restaurant: "Subway",
    category: "Sandwiches",
    price: 300,
    originalPrice: 350,
    image: "src/images/Subway-Sandwiches.webp",
    description: "Flaked tuna mixed with creamy mayo, onion, and celery, served fresh.",
    rating: "4.5",
    reviewCount: "(1800+)",
    deliveryFee: "From Rs.134 with Saver",
    shop: "Time out (Jinah Avenue)",
    minOrder: "Rs. 300"
  },
  {
    id: "subway-7",
    name: "Turkey Breast",
    restaurant: "Subway",
    category: "Sandwiches",
    price: 280,
    originalPrice: 330,
    image: "src/images/Subway-Sandwiches.webp",
    description: "Sliced turkey breast, lettuce, tomato, and a drizzle of cranberry sauce.",
    rating: "4.8",
    reviewCount: "(2200+)",
    deliveryFee: "From Rs.134 with Saver",
    shop: "Time out (Jinah Avenue)",
    minOrder: "Rs. 280"
  },

  // ================== MCDONALD'S ==================
  {
    id: "mcdonalds-1",
    name: "McDonald’s – F9 Pa...",
    restaurant: "McDonald’s",
    category: "Fast Food",
    price: 75,
    originalPrice: null,
    image: "src/images/McDonalsds.webp",
    description: "15–30 min • $$ • Fast Food • In‑Store Price",
    rating: "4.6",
    reviewCount: "(30000+)",
    shop: "Family Cash & Carry G-10 M",
    deliveryFee: "Rs.75",
    minOrder: "Rs. 75"
  },
  {
    id: "mcdonalds-2",
    name: "McDonald’s – Centa...",
    restaurant: "McDonald’s",
    category: "Fast Food",
    price: 134,
    originalPrice: null,
    image: "src/images/mcdonals2.jpg",
    description: "From 10 min • $$ • Fast Food • In‑Store Pri...",
    rating: "4.7",
    reviewCount: "(5000+)",
    deliveryFee: "From Rs.134 with Saver",
    shop: "Family Cash & Carry G-10 M",
    minOrder: "Rs. 134"
  },
  {
    id: "mcdonalds-3",
    name: "Quarter Pounder",
    restaurant: "McDonald’s",
    category: "Fast Food",
    price: 450,
    originalPrice: 500,
    image: "src/images/McDonalsds.webp",
    description: "Juicy 100% beef patty, onions, pickles, and cheese in a sesame seed bun.",
    rating: "4.8",
    reviewCount: "(15000+)",
    deliveryFee: "Rs. 75",
    shop: "Time out (Jinah Avenue)",
    minOrder: "Rs. 200"
  },
  {
    id: "mcdonalds-4",
    name: "McChicken",
    restaurant: "McDonald’s",
    category: "Fast Food",
    price: 200,
    originalPrice: 250,
    image: "src/images/mcdonals2.jpg",
    description: "Crispy chicken breast sandwich with lettuce and creamy mayo.",
    rating: "4.6",
    reviewCount: "(12000+)",
    deliveryFee: "Rs. 75",
    shop: "Family Cash & Carry G-10 M",
    minOrder: "Rs. 200"
  },
  {
    id: "mcdonalds-5",
    name: "Big Mac",
    restaurant: "McDonald’s",
    category: "Fast Food",
    price: 550,
    originalPrice: 620,
    image: "src/images/McDonalsds.webp",
    description: "Double beef patty with special sauce, lettuce, cheese, pickles, and onions.",
    rating: "4.9",
    reviewCount: "(25000+)",
    deliveryFee: "Rs. 75",
    shop: "Time out (Jinah Avenue)",
    minOrder: "Rs. 300"
  },
  {
    id: "mcdonalds-6",
    name: "Chicken McNuggets (9 pcs)",
    restaurant: "McDonald’s",
    category: "Fast Food",
    price: 350,
    originalPrice: 400,
    image: "src/images/mcdonals2.jpg",
    description: "9 crispy, golden chicken nuggets served with your choice of dipping sauce.",
    rating: "4.5",
    reviewCount: "(18000+)",
    deliveryFee: "Rs. 75",
    shop: "Time out (Jinah Avenue)",
    minOrder: "Rs. 200"
  },
  {
    id: "mcdonalds-7",
    name: "Filet-O-Fish",
    restaurant: "McDonald’s",
    category: "Fast Food",
    price: 300,
    originalPrice: 350,
    image: "src/images/McDonalsds.webp",
    description: "Crispy fish fillet topped with tartar sauce and cheese on a steamed bun.",
    rating: "4.4",
    reviewCount: "(8000+)",
    deliveryFee: "Rs. 75",
    shop: "Family Cash & Carry G-10 M",
    minOrder: "Rs. 200"
  },

  // ================== HARDEE'S ==================
  {
    id: "hardees-1",
    name: "Hardee’s – Centaur...",
    restaurant: "Hardee’s",
    category: "Fast Food",
    price: 134,
    originalPrice: null,
    image: "src/images/Hardees-cen.jpg",
    description: "From 10 min • $$$ • Fast Food • In‑Store P...",
    rating: "4.7",
    reviewCount: "(4000+)",
    deliveryFee: "From Rs.134 with Saver",
    shop: "Time out (Jinah Avenue)",
    minOrder: "Rs. 134",
    offer: "Rs.371 off Rs.371"
  },
  {
    id: "hardees-2",
    name: "Monster Thickburger",
    restaurant: "Hardee’s",
    category: "Fast Food",
    price: 850,
    originalPrice: 950,
    image: "src/images/Hardees-cen.jpg",
    description: "Two charbroiled beef patties, three slices of cheese, and bacon on a sesame bun.",
    rating: "4.9",
    reviewCount: "(2500+)",
    deliveryFee: "From Rs.134 with Saver",
    shop: "Time out (Jinah Avenue)",
    minOrder: "Rs. 400"
  },
  {
    id: "hardees-3",
    name: "Famous Star Burger",
    restaurant: "Hardee’s",
    category: "Fast Food",
    price: 550,
    originalPrice: 600,
    image: "src/images/Hardees-cen.jpg",
    description: "Charbroiled beef patty, lettuce, tomato, onion, pickles, and special sauce.",
    rating: "4.8",
    reviewCount: "(3500+)",
    deliveryFee: "From Rs.134 with Saver",
    shop: "Time out (Jinah Avenue)",
    minOrder: "Rs. 300"
  },
  {
    id: "hardees-4",
    name: "Bacon Cheeseburger",
    restaurant: "Hardee’s",
    category: "Fast Food",
    price: 480,
    originalPrice: 540,
    image: "src/images/Hardees-cen.jpg",
    description: "Beef patty topped with crispy bacon, melted cheese, and crispy onion rings.",
    rating: "4.7",
    reviewCount: "(2000+)",
    deliveryFee: "From Rs.134 with Saver",
    shop: "Time out (Jinah Avenue)",
    minOrder: "Rs. 300"
  },
  {
    id: "hardees-5",
    name: "Crispy Chicken Sandwich",
    restaurant: "Hardee’s",
    category: "Fast Food",
    price: 460,
    originalPrice: 520,
    image: "src/images/Hardees-cen.jpg",
    description: "Fried chicken fillet with lettuce, tomato, and creamy mayo in a soft bun.",
    rating: "4.6",
    reviewCount: "(2800+)",
    deliveryFee: "From Rs.134 with Saver",
    shop: "Time out (Jinah Avenue)",
    minOrder: "Rs. 300"
  },
  {
    id: "hardees-6",
    name: "Frisco Burger",
    restaurant: "Hardee’s",
    category: "Fast Food",
    price: 600,
    originalPrice: 680,
    image: "src/images/Hardees-cen.jpg",
    description: "Beef patty, Swiss cheese, and special Frisco sauce grilled to perfection.",
    rating: "4.8",
    reviewCount: "(1500+)",
    deliveryFee: "From Rs.134 with Saver",
    shop: "Time out (Jinah Avenue)",
    minOrder: "Rs. 400"
  },
  {
    id: "hardees-7",
    name: "Chicken Tenders",
    restaurant: "Hardee’s",
    category: "Fast Food",
    price: 390,
    originalPrice: 450,
    image: "src/images/Hardees-cen.jpg",
    description: "Crispy, golden chicken tenders served with your favorite dipping sauce.",
    rating: "4.5",
    reviewCount: "(1800+)",
    deliveryFee: "From Rs.134 with Saver",
    shop: "Time out (Jinah Avenue)",
    minOrder: "Rs. 250"
  },

  // ================== SUPPORT FOR GAZA ==================
  {
    id: "support-for-gaza-1",
    name: "Support for Gaza – ...",
    restaurant: "Support for Gaza",
    category: "American",
    price: 0,
    originalPrice: null,
    image: "src/images/support for gaza.png",
    description: "5–20 min • $$ • American",
    rating: "4.9",
    reviewCount: "(2000+)",
    deliveryFee: "Free",
    shop: "Time out (Jinah Avenue)",
    minOrder: "Rs. 0"
  },
  {
    id: "support-for-gaza-2",
    name: "Palestinian Falafel",
    restaurant: "Support for Gaza",
    category: "American",
    price: 250,
    originalPrice: 300,
    image: "src/images/support for gaza.png",
    description: "Crispy chickpea falafel wrapped in pita with tahini sauce and fresh veg.",
    rating: "4.8",
    reviewCount: "(500+)",
    deliveryFee: "Free",
    shop: "Time out (Jinah Avenue)",
    minOrder: "Rs. 250"
  },
  {
    id: "support-for-gaza-3",
    name: "Mama's Hummus",
    restaurant: "Support for Gaza",
    category: "American",
    price: 180,
    originalPrice: 220,
    image: "src/images/support for gaza.png",
    description: "Creamy hummus drizzled with olive oil, served with fresh pita bread.",
    rating: "4.9",
    reviewCount: "(800+)",
    deliveryFee: "Free",
    shop: "Time out (Jinah Avenue)",
    minOrder: "Rs. 180"
  },
  {
    id: "support-for-gaza-4",
    name: "Lentil Soup",
    restaurant: "Support for Gaza",
    category: "American",
    price: 150,
    originalPrice: 180,
    image: "src/images/support for gaza.png",
    description: "Hearty red lentil soup simmered with spices, served with warm pita.",
    rating: "4.7",
    reviewCount: "(300+)",
    deliveryFee: "Free",
    shop: "Time out (Jinah Avenue)",
    minOrder: "Rs. 150"
  },
  {
    id: "support-for-gaza-5",
    name: "Stuffed Grape Leaves",
    restaurant: "Support for Gaza",
    category: "American",
    price: 220,
    originalPrice: 260,
    image: "src/images/support for gaza.png",
    description: "Dolmas stuffed with seasoned rice and herbs, served with lemon.",
    rating: "4.6",
    reviewCount: "(200+)",
    deliveryFee: "Free",
    shop: "Time out (Jinah Avenue)",
    minOrder: "Rs. 220"
  },
  {
    id: "support-for-gaza-6",
    name: "Baklava",
    restaurant: "Support for Gaza",
    category: "American",
    price: 120,
    originalPrice: 150,
    image: "src/images/support for gaza.png",
    description: "Layered phyllo pastry filled with nuts and drenched in sweet honey syrup.",
    rating: "4.9",
    reviewCount: "(1000+)",
    deliveryFee: "Free",
    shop: "Time out (Jinah Avenue)",
    minOrder: "Rs. 120"
  },
  {
    id: "support-for-gaza-7",
    name: "Mint Lemonade",
    restaurant: "Support for Gaza",
    category: "American",
    price: 80,
    originalPrice: 100,
    image: "src/images/support for gaza.png",
    description: "Freshly squeezed lemonade infused with fresh mint leaves and sugar.",
    rating: "4.8",
    reviewCount: "(400+)",
    deliveryFee: "Free",
    shop: "Time out (Jinah Avenue)",
    minOrder: "Rs. 80"
  },

  // ================== BASKIN ROBBINS ==================
  {
    id: "baskin-robbins-1",
    name: "Baskin Robbins",
    restaurant: "Baskin Robbins",
    category: "Fast Food",
    price: 204,
    originalPrice: null,
    image: "src/images/baskin robin.webp",
    description: "From 20 min • $$$ • Fast Food • In‑Store P...",
    rating: "4.8",
    reviewCount: "(2000+)",
    deliveryFee: "From Rs.204 with Saver",
    minOrder: "Rs. 200",
    shop: "Time out (Jinah Avenue)",
    offer: "Upto Rs.488 off"
  },
  {
    id: "baskin-robbins-2",
    name: "Chocolate Sundae",
    restaurant: "Baskin Robbins",
    category: "Fast Food",
    price: 300,
    originalPrice: 350,
    image: "src/images/baskin robin.webp",
    description: "Vanilla ice cream topped with rich chocolate syrup, nuts, and a cherry.",
    rating: "4.9",
    reviewCount: "(1500+)",
    deliveryFee: "From Rs.204 with Saver",
    minOrder: "Rs. 300"
  },
  {
    id: "baskin-robbins-3",
    name: "Strawberry Milkshake",
    restaurant: "Baskin Robbins",
    category: "Fast Food",
    price: 250,
    originalPrice: 300,
    image: "src/images/baskin robin.webp",
    description: "Creamy strawberry milkshake blended with real fruit chunks.",
    rating: "4.7",
    reviewCount: "(1200+)",
    deliveryFee: "From Rs.204 with Saver",
    shop: "Time out (Jinah Avenue)",
    minOrder: "Rs. 250"
  },
  {
    id: "baskin-robbins-4",
    name: "Mint Chocolate Chip",
    restaurant: "Baskin Robbins",
    category: "Fast Food",
    price: 280,
    originalPrice: 330,
    image: "src/images/baskin robin.webp",
    description: "Refreshing mint ice cream loaded with dark chocolate chips.",
    rating: "4.8",
    reviewCount: "(900+)",
    deliveryFee: "From Rs.204 with Saver",
    minOrder: "Rs. 280"
  },
  {
    id: "baskin-robbins-5",
    name: "Cookie Dough",
    restaurant: "Baskin Robbins",
    category: "Fast Food",
    price: 320,
    originalPrice: 380,
    image: "src/images/baskin robin.webp",
    description: "Creamy vanilla ice cream packed with chunks of delicious cookie dough.",
    rating: "4.9",
    reviewCount: "(1100+)",
    deliveryFee: "From Rs.204 with Saver",
    minOrder: "Rs. 320"
  },
  {
    id: "baskin-robbins-6",
    name: "Pralines 'n Cream",
    restaurant: "Baskin Robbins",
    category: "Fast Food",
    price: 290,
    originalPrice: 340,
    image: "src/images/baskin robin.webp",
    description: "Vanilla ice cream swirled with caramel and crunchy praline candies.",
    rating: "4.6",
    reviewCount: "(700+)",
    deliveryFee: "From Rs.204 with Saver",
    minOrder: "Rs. 290"
  },
  {
    id: "baskin-robbins-7",
    name: "Rocky Road",
    restaurant: "Baskin Robbins",
    category: "Fast Food",
    price: 310,
    originalPrice: 360,
    image: "src/images/baskin robin.webp",
    description: "Rich chocolate ice cream with marshmallows and toasted almonds.",
    rating: "4.7",
    reviewCount: "(800+)",
    deliveryFee: "From Rs.204 with Saver",
    minOrder: "Rs. 310"
  },

  // ================== LEBANESE NIGHT ==================
  {
    id: "lebanese-night-1",
    name: "Lebanese Night",
    restaurant: "Lebanese Night",
    category: "Lebanese",
    price: 0,
    originalPrice: null,
    image: "src/images/lebanese.jpg",
    description: "25–40 min • $$$ • Lebanese",
    rating: "4.6",
    reviewCount: "(500+)",
    deliveryFee: "Free",
    minOrder: "Rs. 0"
  },
  {
    id: "lebanese-night-2",
    name: "Chicken Shawarma Wrap",
    restaurant: "Lebanese Night",
    category: "Lebanese",
    price: 450,
    originalPrice: 550,
    image: "src/images/lebanese.jpg",
    description: "Marinated chicken wrapped in pita with garlic sauce, pickles, and veggies.",
    rating: "4.8",
    reviewCount: "(300+)",
    deliveryFee: "Free",
    minOrder: "Rs. 450"
  },
  {
    id: "lebanese-night-3",
    name: "Falafel Platter",
    restaurant: "Lebanese Night",
    category: "Lebanese",
    price: 350,
    originalPrice: 400,
    image: "src/images/lebanese.jpg",
    description: "Crispy falafel served with hummus, tabbouleh, and fresh pita bread.",
    rating: "4.5",
    reviewCount: "(200+)",
    deliveryFee: "Free",
    minOrder: "Rs. 350"
  },
  {
    id: "lebanese-night-4",
    name: "Mix Grill Platter",
    restaurant: "Lebanese Night",
    category: "Lebanese",
    price: 850,
    originalPrice: 980,
    image: "src/images/lebanese.jpg",
    description: "A delicious mix of shish kebab, chicken tawook, and kofta on one plate.",
    rating: "4.9",
    reviewCount: "(150+)",
    deliveryFee: "Free",
    minOrder: "Rs. 500"
  },
  {
    id: "lebanese-night-5",
    name: "Vegetarian Mezza",
    restaurant: "Lebanese Night",
    category: "Lebanese",
    price: 420,
    originalPrice: 480,
    image: "src/images/lebanese.jpg",
    description: "Hummus, baba ganoush, tabbouleh, and fresh pita for a tasty vegetarian feast.",
    rating: "4.6",
    reviewCount: "(100+)",
    deliveryFee: "Free",
    minOrder: "Rs. 350"
  },
  {
    id: "lebanese-night-6",
    name: "Lamb Shawarma",
    restaurant: "Lebanese Night",
    category: "Lebanese",
    price: 560,
    originalPrice: 640,
    image: "src/images/lebanese.jpg",
    description: "Tender sliced lamb wrapped in pita with garlic sauce, pickles, and tomatoes.",
    rating: "4.8",
    reviewCount: "(120+)",
    deliveryFee: "Free",
    minOrder: "Rs. 400"
  },
  {
    id: "lebanese-night-7",
    name: "Baklava (Lebanese style)",
    restaurant: "Lebanese Night",
    category: "Lebanese",
    price: 220,
    originalPrice: 260,
    image: "src/images/lebanese.jpg",
    description: "Traditional phyllo pastry stuffed with walnuts and soaked in honey syrup.",
    rating: "4.9",
    reviewCount: "(80+)",
    deliveryFee: "Free",
    minOrder: "Rs. 200"
  },


  /* Now products of html index2.html*/


  // card 1
  {
    id: "fast-food",
    name: "Fast Food",
    restaurant: "",
    category: "Cuisine",
    price: 350,
    originalPrice: null,
    image: "https://images.deliveryhero.io/image/foodpanda/cuisine-images/pk/86.png",
    description: "Category tile — Fast Food",
    rating: "",
    reviewCount: "",
    deliveryFee: "",
    minOrder: ""
  },

  // card 2
  {
    id: "pakistani",
    name: "Pakistani",
    restaurant: "",
    category: "Cuisine",
    price: 370,
    originalPrice: null,
    image: "https://images.deliveryhero.io/image/foodpanda/cuisine-images/pk/139.png",
    description: "Category tile — Pakistani",
    rating: "",
    reviewCount: "",
    deliveryFee: "",
    minOrder: ""
  },

  // card 3
  {
    id: "pizza",
    name: "Pizza",
    restaurant: "",
    category: "Cuisine",
    price: 800,
    originalPrice: null,
    image: "https://images.deliveryhero.io/image/foodpanda/cuisine-images/pk/73.png",
    description: "Category tile — Pizza",
    rating: "",
    reviewCount: "",
    deliveryFee: "",
    minOrder: ""
  },

  // card 4
  {
    id: "desi-doli-roti",
    name: "Desi Doli Roti",
    restaurant: "",
    category: "Cuisine",
    price: 90,
    originalPrice: null,
    image: "https://images.deliveryhero.io/image/foodpanda/cuisine-images/pk/258.png",
    description: "Category tile — Desi Doli Roti",
    rating: "",
    reviewCount: "",
    deliveryFee: "",
    minOrder: ""
  },

  // card 5
  {
    id: "special-rotti",
    name: "Special Rotti",
    restaurant: "",
    category: "Cuisine",
    price: 20,
    originalPrice: null,
    image: "https://images.deliveryhero.io/image/foodpanda/cuisine-images/pk/259.png",
    description: "Category tile — Special Rotti",
    rating: "",
    reviewCount: "",
    deliveryFee: "",
    minOrder: ""
  },

  // card 6
  {
    id: "ghulab-jamun",
    name: "Ghulab Jamun",
    restaurant: "",
    category: "Cuisine",
    price: 30,
    originalPrice: null,
    image: "https://images.deliveryhero.io/image/foodpanda/cuisine-images/pk/84.png",
    description: "Category tile — Ghulab Jamun",
    rating: "",
    reviewCount: "",
    deliveryFee: "",
    minOrder: ""
  },

  // card 7
  {
    id: "handi",
    name: "Handi",
    restaurant: "",
    category: "Cuisine",
    price: 500,
    originalPrice: null,
    image: "https://images.deliveryhero.io/image/foodpanda/cuisine-images/pk/74.png",
    description: "Category tile — Handi",
    rating: "",
    reviewCount: "",
    deliveryFee: "",
    minOrder: ""
  },

  // card 8
  {
    id: "samosay",
    name: "Samosay",
    restaurant: "",
    category: "Cuisine",
    price: 40,
    originalPrice: null,
    image: "https://images.deliveryhero.io/image/foodpanda/cuisine-images/pk/257.png",
    description: "Category tile — Samosay",
    rating: "",
    reviewCount: "",
    deliveryFee: "",
    minOrder: ""
  },

  // card 9
  {
    id: "strawberry",
    name: "Strawberry",
    restaurant: "",
    category: "Cuisine",
    price: 200,
    originalPrice: null,
    image: "https://images.deliveryhero.io/image/foodpanda/cuisine-images/pk/77.png",
    description: "Category tile — Strawberry",
    rating: "",
    reviewCount: "",
    deliveryFee: "",
    minOrder: ""
  },

  // card 10
  {
    id: "continental",
    name: "Continental",
    restaurant: "",
    category: "Cuisine",
    price: 400,
    originalPrice: null,
    image: "https://images.deliveryhero.io/image/foodpanda/cuisine-images/pk/126.png",
    description: "Category tile — Continental",
    rating: "",
    reviewCount: "",
    deliveryFee: "",
    minOrder: ""
  },

  // card 11
  {
    id: "beverages",
    name: "Beverages",
    restaurant: "",
    category: "Cuisine",
    price: 450,
    originalPrice: null,
    image: "https://images.deliveryhero.io/image/foodpanda/cuisine-images/pk/248.png",
    description: "Category tile — Beverages",
    rating: "",
    reviewCount: "",
    deliveryFee: "",
    minOrder: ""
  },


  // Card 12 - Coffeemistry
  {
    id: "coffeemistry-1",
    name: "Coffeemistry",
    restaurant: "Coffeemistry",
    category: "Healthy Food & Coffee",
    price: 550,
    originalPrice: 650,
    image: "https://images.deliveryhero.io/image/fd-pk/LH/l0fn-listing.jpg?width=400&height=225",
    description: "Premium coffee shop offering freshly brewed coffee, healthy snacks, and delicious beverages prepared with quality ingredients.",
    rating: "4.8/5",
    reviewCount: "(500+)",
    deliveryFee: "From Rs.204 with Saver",
    minOrder: "Rs. 299"
  },

  // Card 13 - Dainty Fast Food
  {
    id: "dainty-fast-food-1",
    name: "Dainty Fast Food",
    restaurant: "Dainty Fast Food",
    category: "Fast Food",
    price: 450,
    originalPrice: 550,
    image: "https://images.deliveryhero.io/image/fd-pk/LH/yfls-listing.jpg?width=400&height=225",
    description: "A fast food restaurant serving burgers, fries, wraps, and tasty meals prepared fresh for customers.",
    rating: "4.5/5",
    reviewCount: "(100+)",
    deliveryFee: "From Rs.204 with Saver",
    minOrder: "Rs. 250"
  },

  // Card 14 - New Yorker Pizza F-8
  {
    id: "new-yorker-pizza-f8-1",
    name: "New Yorker Pizza – F-8",
    restaurant: "New Yorker Pizza",
    category: "Pizza",
    price: 1299,
    originalPrice: 1599,
    image: "https://images.deliveryhero.io/image/fd-pk/LH/tp5n-listing.jpg?width=400&height=225",
    description: "Delicious New York style pizzas with fresh toppings, melted cheese, and authentic pizza flavors.",
    rating: "3.8/5",
    reviewCount: "(1000+)",
    deliveryFee: "From Rs.204 with Saver",
    minOrder: "Rs. 500"
  },

  // Card 15 - Karachi Student Biryani
  {
    id: "karachi-student-biryani-1",
    name: "Karachi Student Biryani",
    restaurant: "Karachi Student Biryani",
    category: "Pakistani Food",
    price: 350,
    originalPrice: 450,
    image: "https://images.deliveryhero.io/image/fd-pk/LH/ja40-listing.jpg?width=400&height=225",
    description: "Famous Pakistani biryani with aromatic rice, spicy chicken, and traditional Karachi-style flavors.",
    rating: "4.5/5",
    reviewCount: "(1000+)",
    deliveryFee: "From Rs.204 with Saver",
    minOrder: "Rs. 250"
  },

  // Card 16 - Sugar Loop F8
  {
    id: "sugar-loop-f8-1",
    name: "Sugar Loop – F8",
    restaurant: "Sugar Loop",
    category: "Desserts",
    price: 450,
    originalPrice: 550,
    image: "https://images.deliveryhero.io/image/fd-pk/LH/gfie-listing.jpg?width=400&height=225",
    description: "A dessert cafe offering sweet treats, cakes, and delicious desserts perfect for every occasion.",
    rating: "4.8/5",
    reviewCount: "(36)",
    deliveryFee: "From Rs.204 with Saver",
    minOrder: "Rs. 300"
  },

  // Card 17 - Butt Karhai Tikka F8
  {
    id: "butt-karhai-tikka-f8-1",
    name: "Butt Karhai Tikka – F8",
    restaurant: "Butt Karhai Tikka",
    category: "Pakistani Food",
    price: 850,
    originalPrice: 1000,
    image: "https://images.deliveryhero.io/image/fd-pk/LH/oz19-listing.jpg?width=400&height=225",
    description: "Traditional Pakistani restaurant famous for karhai, tikka, and authentic desi flavors prepared with fresh spices.",
    rating: "4.8/5",
    reviewCount: "(500+)",
    deliveryFee: "From Rs.204 with Saver",
    minOrder: "Rs. 500"
  },

  // Card 18 - The Golden Crust Bakery & Café
  {
    id: "the-golden-crust-bakery-cafe-1",
    name: "The Golden Crust Bakery & Café",
    restaurant: "The Golden Crust Bakery & Café",
    category: "Cakes & Bakery",
    price: 650,
    originalPrice: 800,
    image: "https://images.deliveryhero.io/image/fd-pk/LH/u1j8-listing.jpg?width=400&height=225",
    description: "A bakery and cafe offering fresh cakes, pastries, bakery items, and delicious cafe-style snacks.",
    rating: "4.1/5",
    reviewCount: "(69)",
    deliveryFee: "From Rs.204 with Saver",
    minOrder: "Rs. 300"
  },

  // Card 19 - Lahori Tikka F8
  {
    id: "lahori-tikka-f8-1",
    name: "Lahori Tikka – F8",
    restaurant: "Lahori Tikka",
    category: "Pakistani Food",
    price: 900,
    originalPrice: 1100,
    image: "https://images.deliveryhero.io/image/fd-pk/LH/nscm-listing.jpg?width=400&height=225",
    description: "Serving delicious Lahori-style BBQ, tikka, and traditional Pakistani dishes with rich flavors.",
    rating: "4.7/5",
    reviewCount: "(1000+)",
    deliveryFee: "From Rs.204 with Saver",
    minOrder: "Rs. 500"
  },

  // Card 20 - Chucky’s Chicken New Blue Area
  {
    id: "chuckys-chicken-new-blue-area-1",
    name: "Chucky’s Chicken – New Blue Area",
    restaurant: "Chucky’s Chicken",
    category: "Pakistani Food",
    price: 550,
    originalPrice: 700,
    image: "https://images.deliveryhero.io/image/fd-pk/LH/fu04-listing.jpg?width=400&height=225",
    description: "A chicken-focused restaurant offering tasty chicken meals, burgers, and flavorful fast food options.",
    rating: "4.8/5",
    reviewCount: "(19)",
    deliveryFee: "From Rs.204 with Saver",
    minOrder: "Rs. 300"
  },

  // Card 21 - Doka Mocca
  {
    id: "doka-mocca-1",
    name: "Doka Mocca",
    restaurant: "Doka Mocca",
    category: "Fast Food & Beverages",
    price: 600,
    originalPrice: 750,
    image: "https://images.deliveryhero.io/image/fd-pk/LH/t1mi-listing.jpg?width=400&height=225",
    description: "Popular cafe offering coffee, fast food, snacks, and refreshing beverages in a modern environment.",
    rating: "4.9/5",
    reviewCount: "(3000+)",
    deliveryFee: "From Rs.204 with Saver",
    minOrder: "Rs. 300"
  },


  // Card 22 - The Golden Crust Bakery & Café
  {
    id: "the-golden-crust-bakery-cafe-2",
    name: "The Golden Crust Bakery & Café",
    restaurant: "The Golden Crust Bakery & Café",
    category: "Cakes & Bakery",
    price: 650,
    originalPrice: 800,
    image: "https://images.deliveryhero.io/image/fd-pk/LH/u1j8-listing.jpg?width=400&height=225",
    description: "A premium bakery and cafe offering fresh cakes, pastries, desserts, and delicious bakery items.",
    rating: "4.1/5",
    reviewCount: "(69)",
    deliveryFee: "From Rs.204 with Saver",
    minOrder: "Rs. 300"
  },

  // Card 23 - New Yorker Pizza F-8
  {
    id: "new-yorker-pizza-f8-2",
    name: "New Yorker Pizza – F-8",
    restaurant: "New Yorker Pizza",
    category: "Pizza",
    price: 1299,
    originalPrice: 1599,
    image: "https://images.deliveryhero.io/image/fd-pk/LH/tp5n-listing.jpg?width=400&height=225",
    description: "New York style pizzas prepared with fresh toppings, melted cheese, and delicious flavors.",
    rating: "3.8/5",
    reviewCount: "(1000+)",
    deliveryFee: "From Rs.204 with Saver",
    minOrder: "Rs. 500"
  },

  // Card 24 - Coffeemistry
  {
    id: "coffeemistry-2",
    name: "Coffeemistry",
    restaurant: "Coffeemistry",
    category: "Healthy Food & Coffee",
    price: 550,
    originalPrice: 650,
    image: "https://images.deliveryhero.io/image/fd-pk/LH/l0fn-listing.jpg?width=400&height=225",
    description: "A modern coffee shop serving premium coffee, healthy meals, and refreshing beverages.",
    rating: "4.8/5",
    reviewCount: "(500+)",
    deliveryFee: "From Rs.204 with Saver",
    minOrder: "Rs. 299"
  },

  // Card 25 - Sugar Loop F8
  {
    id: "sugar-loop-f8-2",
    name: "Sugar Loop – F8",
    restaurant: "Sugar Loop",
    category: "Desserts",
    price: 450,
    originalPrice: 550,
    image: "https://images.deliveryhero.io/image/fd-pk/LH/gfie-listing.jpg?width=400&height=225",
    description: "A dessert cafe offering delicious cakes, sweet treats, and bakery items made with quality ingredients.",
    rating: "4.8/5",
    reviewCount: "(36)",
    deliveryFee: "From Rs.204 with Saver",
    minOrder: "Rs. 300"
  },

  // Card 26 - Chucky’s Chicken New Blue Area
  {
    id: "chuckys-chicken-new-blue-area-2",
    name: "Chucky’s Chicken – New Blue Area",
    restaurant: "Chucky’s Chicken",
    category: "Pakistani Food",
    price: 550,
    originalPrice: 700,
    image: "https://images.deliveryhero.io/image/fd-pk/LH/fu04-listing.jpg?width=400&height=225",
    description: "A chicken restaurant serving tasty chicken meals, fast food, and flavorful Pakistani-style dishes.",
    rating: "4.8/5",
    reviewCount: "(19)",
    deliveryFee: "From Rs.204 with Saver",
    minOrder: "Rs. 300"
  },

  // Card 27 - Doka Mocca
  {
    id: "doka-mocca-2",
    name: "Doka Mocca",
    restaurant: "Doka Mocca",
    category: "Fast Food & Beverages",
    price: 600,
    originalPrice: 750,
    image: "https://images.deliveryhero.io/image/fd-pk/LH/t1mi-listing.jpg?width=400&height=225",
    description: "A popular cafe offering coffee, fast food, snacks, and refreshing beverages in a comfortable environment.",
    rating: "4.9/5",
    reviewCount: "(3000+)",
    deliveryFee: "From Rs.204 with Saver",
    minOrder: "Rs. 300"
  },

  // Card 28 - Dainty Fast Food
  {
    id: "dainty-fast-food-2",
    name: "Dainty Fast Food",
    restaurant: "Dainty Fast Food",
    category: "Fast Food",
    price: 450,
    originalPrice: 550,
    image: "https://images.deliveryhero.io/image/fd-pk/LH/yfls-listing.jpg?width=400&height=225",
    description: "A popular fast food restaurant serving burgers, fries, and delicious quick meals with quality taste.",
    rating: "4.5/5",
    reviewCount: "(100+)",
    deliveryFee: "From Rs.204 with Saver",
    minOrder: "Rs. 250"
  },

  // Card 29 - Butt Karhai Tikka F8
  {
    id: "butt-karhai-tikka-f8-2",
    name: "Butt Karhai Tikka – F8",
    restaurant: "Butt Karhai Tikka",
    category: "Pakistani Food",
    price: 850,
    originalPrice: 1000,
    image: "https://images.deliveryhero.io/image/fd-pk/LH/oz19-listing.jpg?width=400&height=225",
    description: "A famous Pakistani restaurant serving traditional karhai, tikka, BBQ, and authentic desi cuisine.",
    rating: "4.8/5",
    reviewCount: "(500+)",
    deliveryFee: "From Rs.204 with Saver",
    minOrder: "Rs. 500"
  },

  // Card 30 - Lahori Tikka F8
  {
    id: "lahori-tikka-f8-2",
    name: "Lahori Tikka – F8",
    restaurant: "Lahori Tikka",
    category: "Pakistani Food",
    price: 900,
    originalPrice: 1100,
    image: "https://images.deliveryhero.io/image/fd-pk/LH/nscm-listing.jpg?width=400&height=225",
    description: "Enjoy authentic Lahori BBQ, tikka, and traditional Pakistani dishes made with special spices.",
    rating: "4.7/5",
    reviewCount: "(1000+)",
    deliveryFee: "From Rs.204 with Saver",
    minOrder: "Rs. 500"
  },

  // Card 31 - Karachi Student Biryani
  {
    id: "karachi-student-biryani-2",
    name: "Karachi Student Biryani",
    restaurant: "Karachi Student Biryani",
    category: "Pakistani Food",
    price: 350,
    originalPrice: 450,
    image: "https://images.deliveryhero.io/image/fd-pk/LH/ja40-listing.jpg?width=400&height=225",
    description: "Famous Karachi-style biryani with aromatic rice, spicy chicken, and traditional Pakistani flavors.",
    rating: "4.5/5",
    reviewCount: "(1000+)",
    deliveryFee: "From Rs.204 with Saver",
    minOrder: "Rs. 250"
  },

  // Card 32 - Muchachos
  {
    id: "muchachos-1",
    name: "Muchachos",
    restaurant: "Muchachos",
    category: "Fast Food",
    price: 650,
    originalPrice: 750,
    image: "https://images.deliveryhero.io/image/fd-pk/LH/npip-listing.jpg?width=400&height=225",
    description: "A popular fast food restaurant offering delicious burgers, sandwiches, and tasty quick meals.",
    rating: "4.9/5",
    reviewCount: "(100+)",
    deliveryFee: "From Rs.204 with Saver",
    minOrder: "Rs. 300"
  },

  // Card 33 - New Quetta Shandaar Restaurant
  {
    id: "new-quetta-shandaar-restaurant-1",
    name: "New Quetta Shandaar Restaurant",
    restaurant: "New Quetta Shandaar Restaurant",
    category: "Pakistani Food",
    price: 500,
    originalPrice: 600,
    image: "https://images.deliveryhero.io/image/fd-pk/LH/zb59-listing.jpeg?width=400&height=225",
    description: "A Pakistani restaurant serving traditional desi dishes with rich flavors and authentic taste.",
    rating: "4.9/5",
    reviewCount: "(500+)",
    deliveryFee: "From Rs.204 with Saver",
    minOrder: "Rs. 300"
  },

  // Card 34 - OD Over Dose Pak China
  {
    id: "over-dose-pak-china-1",
    name: "OD | Over Dose – Pak China",
    restaurant: "OD | Over Dose",
    category: "Desserts",
    price: 450,
    originalPrice: 550,
    image: "https://images.deliveryhero.io/image/fd-pk/LH/gaou-listing.jpg?width=400&height=225",
    description: "A dessert spot offering sweet treats, refreshing items, and delicious desserts for every craving.",
    rating: "3.7/5",
    reviewCount: "(100+)",
    deliveryFee: "From Rs.204 with Saver",
    minOrder: "Rs. 300"
  },

  // Card 35 - Shikarpuri Sweets G9
  {
    id: "shikarpuri-sweets-g9-1",
    name: "Shikarpuri Sweets – G9",
    restaurant: "Shikarpuri Sweets",
    category: "Cakes & Bakery",
    price: 600,
    originalPrice: 700,
    image: "https://images.deliveryhero.io/image/fd-pk/LH/e3h1-listing.jpg?width=400&height=225",
    description: "A famous sweets and bakery shop offering fresh sweets, cakes, bakery items, and traditional treats.",
    rating: "4.8/5",
    reviewCount: "(4000+)",
    deliveryFee: "From Rs.204 with Saver",
    minOrder: "Rs. 300"
  },

  // Card 36 - WeDrink F8 Markaz
  {
    id: "wedrink-f8-markaz-1",
    name: "WeDrink – F8 Markaz",
    restaurant: "WeDrink",
    category: "Pakistani",
    price: 450,
    originalPrice: 550,
    image: "https://images.deliveryhero.io/image/fd-pk/LH/nghg-listing.jpg?width=400&height=225",
    description: "A refreshing food and drinks spot offering tasty beverages and delicious Pakistani favorites.",
    rating: "4.4/5",
    reviewCount: "(5)",
    deliveryFee: "From Rs.204 with Saver",
    minOrder: "Rs. 300"
  },

  // Card 37 - Tayto G9
  {
    id: "tayto-g9-1",
    name: "Tayto – G9",
    restaurant: "Tayto",
    category: "Fast Food",
    price: 600,
    originalPrice: 700,
    image: "https://images.deliveryhero.io/image/fd-pk/LH/ggwa-listing.jpg?width=400&height=225",
    description: "A fast food restaurant serving flavorful snacks, meals, and popular quick bites.",
    rating: "4.8/5",
    reviewCount: "(500+)",
    deliveryFee: "From Rs.204 with Saver",
    minOrder: "Rs. 300"
  },

  // Card 38 - YER Istanbul
  {
    id: "yer-istanbul-1",
    name: "YER ISTANBUL",
    restaurant: "YER ISTANBUL",
    category: "Continental",
    price: 900,
    originalPrice: 1100,
    image: "https://images.deliveryhero.io/image/fd-pk/LH/co6i-listing.jpg?width=400&height=225",
    description: "A continental restaurant offering premium dishes inspired by international flavors and cuisine.",
    rating: "4.9/5",
    reviewCount: "(500+)",
    deliveryFee: "From Rs.204 with Saver",
    minOrder: "Rs. 500"
  },

  // Card 39 - RooftopGrill Hanif Rajput
  {
    id: "rooftopgrill-hanif-rajput-1",
    name: "RooftopGrill – Hanif Rajput",
    restaurant: "Hanif Rajput",
    category: "Pakistani",
    price: 1200,
    originalPrice: 1400,
    image: "https://images.deliveryhero.io/image/fd-pk/LH/mlrz-listing.jpg?width=400&height=225",
    description: "A premium Pakistani dining restaurant famous for grilled dishes and traditional flavors.",
    rating: "4.7/5",
    reviewCount: "(500+)",
    deliveryFee: "From Rs.204 with Saver",
    shop: "Kiani Mart",
    minOrder: "Rs. 500"
  },

  // Card 40 - NOSH Burgers & More
  {
    id: "nosh-burgers-more-1",
    name: "NOSH (BURGERS & MORE)",
    restaurant: "NOSH",
    category: "Fast Food",
    price: 700,
    originalPrice: 850,
    image: "https://images.deliveryhero.io/image/fd-pk/LH/p2kb-listing.jpg?width=400&height=225",
    description: "A popular burger and fast food restaurant serving juicy burgers, snacks, and tasty meals.",
    rating: "4.9/5",
    reviewCount: "(1000+)",
    deliveryFee: "From Rs.204 with Saver",
    minOrder: "Rs. 300"
  },

  // card 41
  {
    id: "lahori-nashta-variety-naan-1",
    name: "Lahori Nashta & Variety Naan",
    category: "Pakistani",
    rating: 4.4,
    reviews: "82",
    deliveryTime: "5-20 min",
    price: "250",
    discount: "20% Off",
    description: "Traditional Lahori breakfast with fresh naan and authentic Pakistani flavors.",
    image: "https://images.deliveryhero.io/image/fd-pk/LH/dehx-listing.jpg?width=400&height=225"
  },

  // card 42
  {
    id: "flow-specialty-coffee-1",
    name: "Flow Specialty Coffee",
    category: "Continental",
    rating: 4.8,
    reviews: "100+",
    deliveryTime: "5-20 min",
    price: "300",
    discount: "20% Off",
    description: "Specialty coffee and continental favorites prepared with premium quality ingredients.",
    image: "https://images.deliveryhero.io/image/fd-pk/LH/maio-listing.jpg?width=400&height=225"
  },

  // card 43
  {
    id: "morso-1",
    name: "Morso",
    category: "Pakistani",
    rating: 4.8,
    reviews: "43",
    deliveryTime: "5-20 min",
    price: "200",
    discount: "30% Off",
    shop: "Kiani Mart",
    description: "A place serving delicious Pakistani cuisine with rich taste and quality meals.",
    image: "https://images.deliveryhero.io/image/fd-pk/LH/sqc1-listing.png?width=400&height=225"
  },

  // card 44
  {
    id: "burgers-network-1",
    name: "Burgers Network",
    category: "Burgers",
    rating: 4.8,
    reviews: "100+",
    deliveryTime: "5-20 min",
    price: "350",
    discount: "25% Off",
    description: "Fresh juicy burgers and fast food options loved by burger fans.",
    image: "https://images.deliveryhero.io/image/fd-pk/LH/i1co-listing.jpg?width=400&height=225"
  },

  // card 45
  {
    id: "sarhad-vegetables-fruit-shop-1",
    name: "Sarhad Vegetables & Fruit Shop",
    category: "Fresh Produce",
    rating: null,
    reviews: "N/A",
    deliveryTime: "5-20 min",
    price: "400",
    discount: "Special Offers",
    description: "Fresh fruits and vegetables with quality products delivered conveniently.",
    image: "https://images.deliveryhero.io/image/fd-pk/LH/vwhj-listing.jpg?width=400&height=225"
  },

  // card 46
  {
    id: "nutrioland-1",
    name: "Nutrioland",
    category: "Fresh Produce",
    rating: 4.1,
    reviews: "100+",
    deliveryTime: "50-70 min",
    price: "179",
    discount: "",
    description: "Fresh fruits, vegetables and healthy produce delivered with quality and convenience.",
    image: "https://images.deliveryhero.io/image/fd-pk/LH/g7yz-listing.jpg?width=400&height=225"
  },

  // card 47
  {
    id: "haagen-dazs-g9-islamabad-1",
    name: "Haagen Dazs – G9 Islamabad",
    category: "Desserts",
    rating: 4.7,
    reviews: "26",
    deliveryTime: "40 min",
    price: "270",
    discount: "",
    description: "Premium desserts and ice cream treats with rich flavors and quality ingredients.",
    image: "https://images.deliveryhero.io/image/fd-pk/LH/z7dw-listing.jpg?width=400&height=225"
  },


  //// extraa
  // ================== MUCHACHOS ==================
  {
    id: "muchachos-2",
    name: "Muchachos Chicken Burger",
    restaurant: "Muchachos",
    category: "Fast Food",
    price: 720,
    originalPrice: 800,
    image: "https://images.deliveryhero.io/image/fd-pk/LH/npip-listing.jpg?width=400&height=225",
    description: "Juicy grilled chicken burger with secret sauce, fresh lettuce, and melted cheese.",
    rating: "4.8/5",
    reviewCount: "(80+)",
    deliveryFee: "From Rs.204 with Saver",
    minOrder: "Rs. 300"
  },
  {
    id: "muchachos-3",
    name: "Muchachos Loaded Fries",
    restaurant: "Muchachos",
    category: "Fast Food",
    price: 380,
    originalPrice: 450,
    image: "https://images.deliveryhero.io/image/fd-pk/LH/npip-listing.jpg?width=400&height=225",
    description: "Crispy golden fries loaded with cheese sauce, bacon bits, and tangy mayo.",
    rating: "4.6/5",
    reviewCount: "(60+)",
    deliveryFee: "From Rs.204 with Saver",
    minOrder: "Rs. 250"
  },

  // ================== NEW QUETTA SHANDAAR RESTAURANT ==================
  {
    id: "new-quetta-shandaar-restaurant-2",
    name: "Quetta Special Karahi",
    restaurant: "New Quetta Shandaar Restaurant",
    category: "Pakistani Food",
    price: 850,
    originalPrice: 950,
    image: "https://images.deliveryhero.io/image/fd-pk/LH/zb59-listing.jpeg?width=400&height=225",
    description: "Authentic Quetta-style karahi cooked with tender meat, tomatoes, and green chilies.",
    rating: "4.8/5",
    reviewCount: "(400+)",
    deliveryFee: "From Rs.204 with Saver",
    minOrder: "Rs. 400"
  },
  {
    id: "new-quetta-shandaar-restaurant-3",
    name: "Tandoori Chicken",
    restaurant: "New Quetta Shandaar Restaurant",
    category: "Pakistani Food",
    price: 650,
    originalPrice: 750,
    image: "https://images.deliveryhero.io/image/fd-pk/LH/zb59-listing.jpeg?width=400&height=225",
    description: "Whole chicken marinated in yogurt and spices, baked to perfection in a clay tandoor.",
    rating: "4.7/5",
    reviewCount: "(350+)",
    deliveryFee: "From Rs.204 with Saver",
    minOrder: "Rs. 350"
  },

  // ================== OD | OVER DOSE – PAK CHINA ==================
  {
    id: "over-dose-pak-china-2",
    name: "Pak China Noodles",
    restaurant: "OD | Over Dose",
    category: "Desserts",
    price: 480,
    originalPrice: 550,
    image: "https://images.deliveryhero.io/image/fd-pk/LH/gaou-listing.jpg?width=400&height=225",
    description: "Stir-fried noodles tossed with vegetables, chicken, and a spicy chili-garlic sauce.",
    rating: "4.5/5",
    reviewCount: "(80+)",
    deliveryFee: "From Rs.204 with Saver",
    minOrder: "Rs. 350"
  },
  {
    id: "over-dose-pak-china-3",
    name: "Chicken Manchurian",
    restaurant: "OD | Over Dose",
    category: "Desserts",
    price: 520,
    originalPrice: 600,
    image: "https://images.deliveryhero.io/image/fd-pk/LH/gaou-listing.jpg?width=400&height=225",
    description: "Deep-fried chicken chunks tossed in a sweet, tangy, and spicy Chinese sauce.",
    rating: "4.6/5",
    reviewCount: "(70+)",
    deliveryFee: "From Rs.204 with Saver",
    minOrder: "Rs. 350"
  },

  // ================== SHIKARPURI SWEETS – G9 ==================
  {
    id: "shikarpuri-sweets-g9-2",
    name: "Gulab Jamun",
    restaurant: "Shikarpuri Sweets",
    category: "Cakes & Bakery",
    price: 250,
    originalPrice: 300,
    image: "https://images.deliveryhero.io/image/fd-pk/LH/e3h1-listing.jpg?width=400&height=225",
    description: "Soft, spongy milk-based sweets soaked in rose-scented sugar syrup.",
    rating: "4.9/5",
    reviewCount: "(3000+)",
    deliveryFee: "From Rs.204 with Saver",
    minOrder: "Rs. 200"
  },
  {
    id: "shikarpuri-sweets-g9-3",
    name: "Jalebi",
    restaurant: "Shikarpuri Sweets",
    category: "Cakes & Bakery",
    price: 180,
    originalPrice: 220,
    image: "https://images.deliveryhero.io/image/fd-pk/LH/e3h1-listing.jpg?width=400&height=225",
    description: "Crispy, golden spiral-shaped sweets dipped in saffron-infused syrup.",
    rating: "4.7/5",
    reviewCount: "(2500+)",
    deliveryFee: "From Rs.204 with Saver",
    minOrder: "Rs. 150"
  },

  // ================== WEDRINK – F8 MARKAZ ==================
  {
    id: "wedrink-f8-markaz-2",
    name: "Mango Smoothie",
    restaurant: "WeDrink",
    category: "Pakistani",
    price: 320,
    originalPrice: 380,
    image: "https://images.deliveryhero.io/image/fd-pk/LH/nghg-listing.jpg?width=400&height=225",
    description: "Freshly blended mango smoothie with a hint of honey and cream.",
    rating: "4.7/5",
    reviewCount: "(40+)",
    deliveryFee: "From Rs.204 with Saver",
    minOrder: "Rs. 300"
  },
  {
    id: "wedrink-f8-markaz-3",
    name: "Pizza Slice",
    restaurant: "WeDrink",
    category: "Pakistani",
    price: 350,
    originalPrice: 420,
    image: "https://images.deliveryhero.io/image/fd-pk/LH/nghg-listing.jpg?width=400&height=225",
    description: "Cheesy pizza slice with pepperoni and fresh herbs, perfect for a quick bite.",
    rating: "4.5/5",
    reviewCount: "(35+)",
    shop: "Vape Union – F7", deliveryFee: "From Rs.204 with Saver",
    minOrder: "Rs. 300"
  },

  // ================== TAYTO – G9 ==================
  {
    id: "tayto-g9-2",
    name: "Spicy Chicken Wrap",
    restaurant: "Tayto",
    category: "Fast Food",
    price: 480,
    originalPrice: 560,
    image: "https://images.deliveryhero.io/image/fd-pk/LH/ggwa-listing.jpg?width=400&height=225",
    description: "Spicy grilled chicken wrapped with lettuce, tomatoes, and tangy sauce.",
    rating: "4.7/5",
    reviewCount: "(400+)",
    deliveryFee: "From Rs.204 with Saver",
    minOrder: "Rs. 300"
  },
  {
    id: "tayto-g9-3",
    name: "BBQ Cheese Fries",
    restaurant: "Tayto",
    category: "Fast Food",
    price: 390,
    originalPrice: 450,
    image: "https://images.deliveryhero.io/image/fd-pk/LH/ggwa-listing.jpg?width=400&height=225",
    description: "Crispy fries topped with melted cheese, BBQ sauce, and spring onions.",
    rating: "4.6/5",
    reviewCount: "(350+)",
    shop: "Vape Union – F7", deliveryFee: "From Rs.204 with Saver",
    minOrder: "Rs. 300"
  },

  // ================== YER ISTANBUL ==================
  {
    id: "yer-istanbul-2",
    name: "Istanbul Kebab Platter",
    restaurant: "YER ISTANBUL",
    category: "Continental",
    price: 1100,
    originalPrice: 1300,
    image: "https://images.deliveryhero.io/image/fd-pk/LH/co6i-listing.jpg?width=400&height=225",
    description: "A rich platter of juicy kebabs, grilled veggies, and creamy garlic sauce.",
    rating: "4.8/5",
    reviewCount: "(400+)",
    deliveryFee: "From Rs.204 with Saver",
    minOrder: "Rs. 500"
  },
  {
    id: "yer-istanbul-3",
    name: "Baklava",
    restaurant: "YER ISTANBUL",
    category: "Continental",
    price: 400,
    originalPrice: 480,
    image: "https://images.deliveryhero.io/image/fd-pk/LH/co6i-listing.jpg?width=400&height=225",
    description: "Layers of phyllo pastry stuffed with walnuts and drenched in honey syrup.",
    rating: "4.9/5",
    reviewCount: "(300+)",
    deliveryFee: "From Rs.204 with Saver",
    minOrder: "Rs. 300"
  },

  // ================== ROOFTOPGRIL – HANIF RAJPUT ==================
  {
    id: "rooftopgrill-hanif-rajput-2",
    name: "Chicken Tikka Boti",
    restaurant: "Hanif Rajput",
    category: "Pakistani",
    price: 800,
    originalPrice: 950,
    image: "https://images.deliveryhero.io/image/fd-pk/LH/mlrz-listing.jpg?width=400&height=225",
    description: "Marinated chicken pieces grilled to perfection, served with fresh mint chutney.",
    rating: "4.8/5",
    reviewCount: "(400+)",
    deliveryFee: "From Rs.204 with Saver",
    shop: "Vape Union – F7", minOrder: "Rs. 500"
  },
  {
    id: "rooftopgrill-hanif-rajput-3",
    name: "Mutton Chops",
    restaurant: "Hanif Rajput",
    category: "Pakistani",
    price: 1200,
    originalPrice: 1400,
    image: "https://images.deliveryhero.io/image/fd-pk/LH/mlrz-listing.jpg?width=400&height=225",
    description: "Succulent mutton chops grilled with spicy marinade, a true BBQ delicacy.",
    rating: "4.9/5",
    reviewCount: "(350+)",
    deliveryFee: "From Rs.204 with Saver",
    minOrder: "Rs. 700"
  },

  // ================== NOSH (BURGERS & MORE) ==================
  {
    id: "nosh-burgers-more-2",
    name: "Double Cheeseburger",
    restaurant: "NOSH",
    category: "Fast Food",
    price: 850,
    originalPrice: 980,
    image: "https://images.deliveryhero.io/image/fd-pk/LH/p2kb-listing.jpg?width=400&height=225",
    description: "Two beef patties, double cheese, lettuce, tomato, and special NOSH sauce.",
    rating: "4.9/5",
    reviewCount: "(800+)",
    deliveryFee: "From Rs.204 with Saver",
    minOrder: "Rs. 400"
  },
  {
    id: "nosh-burgers-more-3",
    name: "Crispy Chicken Burger",
    restaurant: "NOSH",
    category: "Fast Food",
    price: 620,
    originalPrice: 720,
    image: "https://images.deliveryhero.io/image/fd-pk/LH/p2kb-listing.jpg?width=400&height=225",
    description: "Golden crispy chicken fillet with fresh lettuce, tomato, and creamy mayo.",
    rating: "4.7/5",
    reviewCount: "(600+)",
    deliveryFee: "From Rs.204 with Saver",
    minOrder: "Rs. 350"
  },

  // ================== LAHORI NASHTA & VARIETY NAAN ==================
  {
    id: "lahori-nashta-variety-naan-2",
    name: "Halwa Puri",
    restaurant: "Lahori Nashta & Variety Naan",
    category: "Pakistani",
    price: 280,
    originalPrice: 340,
    image: "https://images.deliveryhero.io/image/fd-pk/LH/dehx-listing.jpg?width=400&height=225",
    description: "A traditional Lahori breakfast of fluffy puris and sweet semolina halwa.",
    rating: "4.6/5",
    reviewCount: "(60+)",
    deliveryFee: "From Rs.204 with Saver",
    minOrder: "Rs. 250"
  },
  {
    id: "lahori-nashta-variety-naan-3",
    name: "Nihari with Naan",
    restaurant: "Lahori Nashta & Variety Naan",
    category: "Pakistani",
    price: 450,
    originalPrice: 520,
    image: "https://images.deliveryhero.io/image/fd-pk/LH/dehx-listing.jpg?width=400&height=225",
    description: "Slow-cooked beef nihari served with a large, freshly baked naan.",
    rating: "4.8/5",
    reviewCount: "(75+)",
    deliveryFee: "From Rs.204 with Saver",
    minOrder: "Rs. 350"
  },

  // ================== FLOW SPECIALTY COFFEE ==================
  {
    id: "flow-specialty-coffee-2",
    name: "Iced Latte",
    restaurant: "Flow Specialty Coffee",
    category: "Continental",
    price: 380,
    originalPrice: 440,
    image: "https://images.deliveryhero.io/image/fd-pk/LH/maio-listing.jpg?width=400&height=225",
    description: "Chilled espresso mixed with creamy milk, served over ice.",
    rating: "4.9/5",
    reviewCount: "(90+)",
    deliveryFee: "From Rs.204 with Saver",
    shop: "Vape Union – F7",
    minOrder: "Rs. 250"
  },
  {
    id: "flow-specialty-coffee-3",
    name: "Croissant",
    restaurant: "Flow Specialty Coffee",
    category: "Continental",
    price: 250,
    originalPrice: 300,
    image: "https://images.deliveryhero.io/image/fd-pk/LH/maio-listing.jpg?width=400&height=225",
    description: "Freshly baked, flaky and buttery French croissant.",
    rating: "4.7/5",
    reviewCount: "(80+)",
    deliveryFee: "From Rs.204 with Saver",
    shop: "Sarhad Vegetables & Fruits",
    minOrder: "Rs. 200"
  },

  // ================== MORSO ==================
  {
    id: "morso-2",
    name: "Morso Special Pizza",
    restaurant: "Morso",
    category: "Pakistani",
    price: 650,
    originalPrice: 750,
    image: "https://images.deliveryhero.io/image/fd-pk/LH/sqc1-listing.png?width=400&height=225",
    description: "Hand-stretched pizza topped with Morso's signature blend of cheeses and pepperoni.",
    rating: "4.7/5",
    reviewCount: "(30+)",
    deliveryFee: "From Rs.204 with Saver",
    shop: "Sarhad Vegetables & Fruits",
    minOrder: "Rs. 350"
  },
  {
    id: "morso-3",
    name: "Pasta Bolognese",
    restaurant: "Morso",
    category: "Pakistani",
    price: 420,
    originalPrice: 490,
    image: "https://images.deliveryhero.io/image/fd-pk/LH/sqc1-listing.png?width=400&height=225",
    description: "Spaghetti tossed in rich meat sauce, topped with parmesan cheese.",
    rating: "4.6/5",
    reviewCount: "(25+)",
    deliveryFee: "From Rs.204 with Saver",
    shop: "Sarhad Vegetables & Fruits",
    minOrder: "Rs. 300"
  },

  // ================== BURGERS NETWORK ==================
  {
    id: "burgers-network-2",
    name: "Classic Beef Burger",
    restaurant: "Burgers Network",
    category: "Burgers",
    price: 380,
    originalPrice: 440,
    image: "https://images.deliveryhero.io/image/fd-pk/LH/i1co-listing.jpg?width=400&height=225",
    description: "A classic beef patty grilled to your liking, with lettuce and special sauce.",
    rating: "4.8/5",
    reviewCount: "(80+)",
    deliveryFee: "From Rs.204 with Saver",
    minOrder: "Rs. 300"
  },
  {
    id: "burgers-network-3",
    name: "Chicken Zinger Burger",
    restaurant: "Burgers Network",
    category: "Burgers",
    price: 400,
    originalPrice: 460,
    image: "https://images.deliveryhero.io/image/fd-pk/LH/i1co-listing.jpg?width=400&height=225",
    description: "Crispy zinger chicken fillet with fresh lettuce, mayo, and a spicy kick.",
    rating: "4.7/5",
    reviewCount: "(70+)",
    deliveryFee: "From Rs.204 with Saver",
    shop: "Sarhad Vegetables & Fruits",
    minOrder: "Rs. 300"
  },

  // ================== SARHAD VEGETABLES & FRUIT SHOP ==================
  {
    id: "sarhad-vegetables-fruit-shop-2",
    name: "Mixed Fruit Box",
    restaurant: "Sarhad Vegetables & Fruit Shop",
    category: "Fresh Produce",
    price: 280,
    originalPrice: 340,
    image: "https://images.deliveryhero.io/image/fd-pk/LH/vwhj-listing.jpg?width=400&height=225",
    description: "A curated box of the freshest seasonal fruits, perfect for healthy snacking.",
    rating: "4.5/5",
    reviewCount: "(20+)",
    deliveryFee: "From Rs.204 with Saver",
    shop: "Sarhad Vegetables & Fruits",
    minOrder: "Rs. 200"
  },
  {
    id: "sarhad-vegetables-fruit-shop-3",
    name: "Organic Vegetables Pack",
    restaurant: "Sarhad Vegetables & Fruit Shop",
    category: "Fresh Produce",
    price: 220,
    originalPrice: 260,
    image: "https://images.deliveryhero.io/image/fd-pk/LH/vwhj-listing.jpg?width=400&height=225",
    description: "A selection of farm-fresh organic vegetables, ready to cook.",
    rating: "4.6/5",
    reviewCount: "(15+)",
    deliveryFee: "From Rs.204 with Saver",
    shop: "Pandamart",
    minOrder: "Rs. 200"
  },

  // ================== NUTRIOLAND ==================
  {
    id: "nutrioland-2",
    name: "Vegan Salad Bowl",
    restaurant: "Nutrioland",
    category: "Fresh Produce",
    price: 320,
    originalPrice: 380,
    image: "https://images.deliveryhero.io/image/fd-pk/LH/g7yz-listing.jpg?width=400&height=225",
    description: "Fresh greens, quinoa, avocado, cherry tomatoes, and a tangy vinaigrette.",
    rating: "4.6/5",
    reviewCount: "(80+)",
    deliveryFee: "From Rs.179",
    minOrder: "Rs. 250"
  },
  {
    id: "nutrioland-3",
    name: "Fresh Smoothie",
    restaurant: "Nutrioland",
    category: "Fresh Produce",
    price: 250,
    originalPrice: 300,
    image: "https://images.deliveryhero.io/image/fd-pk/LH/g7yz-listing.jpg?width=400&height=225",
    description: "A refreshing blend of fresh fruits and vegetables, made to order.",
    rating: "4.7/5",
    reviewCount: "(60+)",
    shop: "Pandamart",
    deliveryFee: "From Rs.179",
    minOrder: "Rs. 200"
  },

  // ================== HAAGEN DAZS – G9 ISLAMABAD ==================
  {
    id: "haagen-dazs-g9-islamabad-2",
    name: "Belgian Chocolate Pint",
    restaurant: "Haagen Dazs",
    category: "Desserts",
    price: 450,
    originalPrice: 520,
    image: "https://images.deliveryhero.io/image/fd-pk/LH/z7dw-listing.jpg?width=400&height=225",
    description: "Decadent Belgian chocolate ice cream, rich and creamy.",
    rating: "4.9/5",
    reviewCount: "(20+)",
    shop: "Pandamart",
    deliveryFee: "From Rs.152 with Saver",
    minOrder: "Rs. 300"
  },
  {
    id: "haagen-dazs-g9-islamabad-3",
    name: "Strawberry Cheesecake Ice Cream",
    restaurant: "Haagen Dazs",
    category: "Desserts",
    price: 480,
    originalPrice: 550,
    image: "https://images.deliveryhero.io/image/fd-pk/LH/z7dw-listing.jpg?width=400&height=225",
    description: "Creamy ice cream swirled with real strawberry chunks and cheesecake bits.",
    rating: "4.8/5",
    reviewCount: "(18+)",
    deliveryFee: "From Rs.152 with Saver",
    minOrder: "Rs. 300",
    shop: "Pandamart"
  }
];

