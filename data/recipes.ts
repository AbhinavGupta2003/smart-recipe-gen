export type Recipe = {
  id: number; title: string; description: string; cuisine: string; difficulty: 'easy'|'medium'|'hard'; time: number; servings: number; dietary: string[]; keyIngredients: string[]; allIngredients: string[]; ingredients: string[]; steps: string[]; nutrition: { calories: number; protein: number; carbs: number; fat: number };
  missingSensitive?: string[];
};

export const RECIPES: Recipe[] = [
  {
    "id": 1,
    "title": "Masala Omelette",
    "description": "Spiced Indian-style omelette with onions, tomatoes, and fresh coriander.",
    "cuisine": "Indian",
    "difficulty": "easy",
    "time": 15,
    "servings": 2,
    "dietary": [
      "keto"
    ],
    "keyIngredients": [
      "egg",
      "onion",
      "tomato"
    ],
    "allIngredients": [
      "egg",
      "onion",
      "tomato",
      "chili",
      "coriander",
      "salt",
      "pepper",
      "butter"
    ],
    "ingredients": [
      "4 eggs",
      "1 onion, finely chopped",
      "1 tomato, chopped",
      "1 green chili, chopped",
      "2 tbsp coriander leaves",
      "salt & pepper",
      "1 tbsp butter"
    ],
    "steps": [
      "Beat eggs with salt and pepper.",
      "Saut\u00e9 onion, chili, and tomato in butter.",
      "Pour eggs, cook and fold.",
      "Garnish with coriander and serve."
    ],
    "nutrition": {
      "calories": 220,
      "protein": 14,
      "carbs": 3,
      "fat": 17
    }
  },
  {
    "id": 2,
    "title": "Tomato Basil Pasta",
    "description": "Italian classic made simple at home.",
    "cuisine": "Italian",
    "difficulty": "easy",
    "time": 25,
    "servings": 2,
    "dietary": [
      "vegetarian"
    ],
    "keyIngredients": [
      "pasta",
      "tomato"
    ],
    "allIngredients": [
      "garlic",
      "pasta",
      "pepper",
      "basil",
      "tomato",
      "olive oil",
      "salt"
    ],
    "ingredients": [
      "200 g pasta",
      "2 tomatoes, chopped",
      "2 cloves garlic",
      "2 tbsp olive oil",
      "basil leaves",
      "salt & pepper"
    ],
    "steps": [
      "Boil pasta until al dente.",
      "Saut\u00e9 garlic, add tomatoes.",
      "Toss pasta with sauce, add basil."
    ],
    "nutrition": {
      "calories": 350,
      "protein": 12,
      "carbs": 50,
      "fat": 10
    }
  },
  {
    "id": 3,
    "title": "Veg Fried Rice",
    "description": "Chinese classic made simple at home.",
    "cuisine": "Chinese",
    "difficulty": "easy",
    "time": 20,
    "servings": 2,
    "dietary": [
      "vegan",
      "gluten-free"
    ],
    "keyIngredients": [
      "rice",
      "carrot",
      "bell_pepper"
    ],
    "allIngredients": [
      "carrot",
      "soy sauce",
      "garlic",
      "ginger",
      "rice",
      "onion",
      "bell_pepper"
    ],
    "ingredients": [
      "2 cups cooked rice",
      "1/2 cup carrot, diced",
      "1/2 cup bell pepper, diced",
      "1/2 onion, chopped",
      "1 tbsp ginger-garlic",
      "2 tbsp soy sauce"
    ],
    "steps": [
      "Stir-fry aromatics.",
      "Add veggies, then rice.",
      "Season with soy and toss."
    ],
    "nutrition": {
      "calories": 350,
      "protein": 12,
      "carbs": 50,
      "fat": 10
    }
  },
  {
    "id": 4,
    "title": "Chicken Curry",
    "description": "Indian classic made simple at home.",
    "cuisine": "Indian",
    "difficulty": "medium",
    "time": 40,
    "servings": 4,
    "dietary": [],
    "keyIngredients": [
      "chicken",
      "onion",
      "tomato"
    ],
    "allIngredients": [
      "cumin",
      "chicken",
      "garlic",
      "ginger",
      "chili",
      "turmeric",
      "tomato",
      "oil",
      "onion",
      "salt"
    ],
    "ingredients": [
      "500 g chicken",
      "2 onions",
      "2 tomatoes",
      "1 tbsp ginger-garlic paste",
      "spices as listed",
      "2 tbsp oil",
      "salt"
    ],
    "steps": [
      "Brown onions, add ginger-garlic.",
      "Add tomatoes & spices.",
      "Add chicken, cook until done."
    ],
    "nutrition": {
      "calories": 350,
      "protein": 12,
      "carbs": 50,
      "fat": 10
    }
  },
  {
    "id": 5,
    "title": "Grilled Salmon with Lemon",
    "description": "American classic made simple at home.",
    "cuisine": "American",
    "difficulty": "easy",
    "time": 20,
    "servings": 2,
    "dietary": [
      "keto",
      "gluten-free"
    ],
    "keyIngredients": [
      "fish",
      "lemon"
    ],
    "allIngredients": [
      "lemon",
      "fish",
      "pepper",
      "salmon",
      "olive oil",
      "salt"
    ],
    "ingredients": [
      "2 salmon fillets",
      "1 lemon",
      "salt & pepper",
      "1 tbsp olive oil"
    ],
    "steps": [
      "Season salmon.",
      "Grill 3\u20134 min per side.",
      "Finish with lemon."
    ],
    "nutrition": {
      "calories": 350,
      "protein": 12,
      "carbs": 50,
      "fat": 10
    }
  },
  {
    "id": 6,
    "title": "Paneer Tikka",
    "description": "Indian classic made simple at home.",
    "cuisine": "Indian",
    "difficulty": "medium",
    "time": 35,
    "servings": 3,
    "dietary": [
      "vegetarian",
      "gluten-free"
    ],
    "keyIngredients": [
      "cheese",
      "yogurt"
    ],
    "allIngredients": [
      "lemon",
      "cumin",
      "chili",
      "pepper",
      "cheese",
      "turmeric",
      "yogurt",
      "paneer",
      "salt"
    ],
    "ingredients": [
      "300 g paneer",
      "1/2 cup yogurt",
      "spices as listed",
      "lemon juice"
    ],
    "steps": [
      "Marinate paneer.",
      "Skewer and grill.",
      "Serve hot with lemon."
    ],
    "nutrition": {
      "calories": 350,
      "protein": 12,
      "carbs": 50,
      "fat": 10
    }
  },
  {
    "id": 7,
    "title": "Mushroom Risotto",
    "description": "Italian classic made simple at home.",
    "cuisine": "Italian",
    "difficulty": "hard",
    "time": 45,
    "servings": 3,
    "dietary": [
      "vegetarian",
      "gluten-free"
    ],
    "keyIngredients": [
      "mushroom",
      "rice"
    ],
    "allIngredients": [
      "mushroom",
      "onion",
      "garlic",
      "parmesan",
      "arborio rice",
      "butter",
      "rice",
      "stock"
    ],
    "ingredients": [
      "1 cup arborio rice",
      "200 g mushrooms",
      "1 onion",
      "2 cloves garlic",
      "4 cups stock",
      "parmesan",
      "1 tbsp butter"
    ],
    "steps": [
      "Saut\u00e9 onions and mushrooms.",
      "Add rice, ladle stock, stir.",
      "Finish with butter & parmesan."
    ],
    "nutrition": {
      "calories": 350,
      "protein": 12,
      "carbs": 50,
      "fat": 10
    }
  },
  {
    "id": 8,
    "title": "Broccoli Stir-Fry",
    "description": "Thai classic made simple at home.",
    "cuisine": "Thai",
    "difficulty": "easy",
    "time": 15,
    "servings": 2,
    "dietary": [
      "vegan",
      "gluten-free"
    ],
    "keyIngredients": [
      "broccoli",
      "garlic"
    ],
    "allIngredients": [
      "broccoli",
      "garlic",
      "soy sauce",
      "chili",
      "sesame",
      "oil"
    ],
    "ingredients": [
      "2 cups broccoli florets",
      "3 cloves garlic",
      "1 tbsp oil",
      "1 tbsp soy sauce",
      "chili flakes"
    ],
    "steps": [
      "Stir-fry garlic & broccoli.",
      "Splash soy, toss with chili."
    ],
    "nutrition": {
      "calories": 350,
      "protein": 12,
      "carbs": 50,
      "fat": 10
    }
  },
  {
    "id": 9,
    "title": "Beef Tacos",
    "description": "Mexican classic made simple at home.",
    "cuisine": "Mexican",
    "difficulty": "easy",
    "time": 25,
    "servings": 3,
    "dietary": [],
    "keyIngredients": [
      "beef",
      "onion"
    ],
    "allIngredients": [
      "tortillas",
      "cumin",
      "ground beef",
      "chili",
      "cheese",
      "lettuce",
      "tomato",
      "onion",
      "beef"
    ],
    "ingredients": [
      "6 tortillas",
      "300 g ground beef",
      "1 onion",
      "spices as listed",
      "toppings of choice"
    ],
    "steps": [
      "Cook beef with spices.",
      "Warm tortillas.",
      "Assemble tacos with toppings."
    ],
    "nutrition": {
      "calories": 350,
      "protein": 12,
      "carbs": 50,
      "fat": 10
    }
  },
  {
    "id": 10,
    "title": "Chickpea Salad",
    "description": "Mediterranean classic made simple at home.",
    "cuisine": "Mediterranean",
    "difficulty": "easy",
    "time": 10,
    "servings": 2,
    "dietary": [
      "vegan",
      "gluten-free"
    ],
    "keyIngredients": [
      "tomato",
      "lemon"
    ],
    "allIngredients": [
      "lemon",
      "pepper",
      "cucumber",
      "tomato",
      "salt",
      "onion",
      "olive oil",
      "chickpeas"
    ],
    "ingredients": [
      "1 can chickpeas",
      "1 tomato",
      "1/2 onion",
      "1 lemon",
      "olive oil",
      "1/2 cucumber",
      "salt & pepper"
    ],
    "steps": [
      "Chop veg, mix with chickpeas.",
      "Dress with lemon & oil."
    ],
    "nutrition": {
      "calories": 350,
      "protein": 12,
      "carbs": 50,
      "fat": 10
    }
  },
  {
    "id": 11,
    "title": "Aloo Gobi",
    "description": "Indian classic made simple at home.",
    "cuisine": "Indian",
    "difficulty": "medium",
    "time": 30,
    "servings": 4,
    "dietary": [
      "vegan",
      "gluten-free"
    ],
    "keyIngredients": [
      "potato",
      "cauliflower"
    ],
    "allIngredients": [
      "potato",
      "cumin",
      "garlic",
      "ginger",
      "cauliflower",
      "chili",
      "turmeric",
      "tomato",
      "oil",
      "onion",
      "salt"
    ],
    "ingredients": [
      "2 potatoes",
      "1 small cauliflower",
      "1 onion",
      "1 tomato",
      "spices as listed",
      "2 tbsp oil",
      "salt"
    ],
    "steps": [
      "Saut\u00e9 aromatics.",
      "Add spices, potatoes & cauliflower.",
      "Cook until tender."
    ],
    "nutrition": {
      "calories": 350,
      "protein": 12,
      "carbs": 50,
      "fat": 10
    }
  },
  {
    "id": 12,
    "title": "Shakshuka",
    "description": "Middle Eastern classic made simple at home.",
    "cuisine": "Middle Eastern",
    "difficulty": "easy",
    "time": 25,
    "servings": 3,
    "dietary": [
      "keto",
      "vegetarian"
    ],
    "keyIngredients": [
      "egg",
      "tomato"
    ],
    "allIngredients": [
      "cumin",
      "garlic",
      "chili",
      "egg",
      "tomato",
      "onion",
      "olive oil",
      "salt"
    ],
    "ingredients": [
      "4 eggs",
      "4 tomatoes",
      "1 onion",
      "2 cloves garlic",
      "spices as listed",
      "2 tbsp olive oil",
      "salt"
    ],
    "steps": [
      "Cook sauce of tomato & aromatics.",
      "Crack eggs, simmer till set."
    ],
    "nutrition": {
      "calories": 350,
      "protein": 12,
      "carbs": 50,
      "fat": 10
    }
  },
  {
    "id": 13,
    "title": "Caprese Salad",
    "description": "Italian classic made simple at home.",
    "cuisine": "Italian",
    "difficulty": "easy",
    "time": 10,
    "servings": 2,
    "dietary": [
      "vegetarian",
      "gluten-free",
      "keto"
    ],
    "keyIngredients": [
      "tomato",
      "cheese"
    ],
    "allIngredients": [
      "mozzarella",
      "pepper",
      "basil",
      "cheese",
      "tomato",
      "olive oil",
      "salt"
    ],
    "ingredients": [
      "2 tomatoes",
      "150 g mozzarella",
      "basil",
      "olive oil",
      "salt & pepper"
    ],
    "steps": [
      "Slice and arrange.",
      "Drizzle oil, season."
    ],
    "nutrition": {
      "calories": 350,
      "protein": 12,
      "carbs": 50,
      "fat": 10
    }
  },
  {
    "id": 14,
    "title": "Veggie Sandwich",
    "description": "American classic made simple at home.",
    "cuisine": "American",
    "difficulty": "easy",
    "time": 10,
    "servings": 2,
    "dietary": [
      "vegetarian"
    ],
    "keyIngredients": [
      "bread",
      "tomato"
    ],
    "allIngredients": [
      "onion",
      "mayonnaise",
      "cheese",
      "lettuce",
      "tomato",
      "bread"
    ],
    "ingredients": [
      "4 slices bread",
      "tomato",
      "lettuce",
      "cheese",
      "onion",
      "mayo"
    ],
    "steps": [
      "Layer all between bread slices."
    ],
    "nutrition": {
      "calories": 350,
      "protein": 12,
      "carbs": 50,
      "fat": 10
    }
  },
  {
    "id": 15,
    "title": "Egg Fried Rice",
    "description": "Chinese classic made simple at home.",
    "cuisine": "Chinese",
    "difficulty": "easy",
    "time": 20,
    "servings": 2,
    "dietary": [
      "gluten-free"
    ],
    "keyIngredients": [
      "rice",
      "egg"
    ],
    "allIngredients": [
      "soy sauce",
      "spring onion",
      "egg",
      "oil",
      "rice"
    ],
    "ingredients": [
      "2 cups cooked rice",
      "2 eggs",
      "spring onion",
      "2 tbsp soy sauce",
      "1 tbsp oil"
    ],
    "steps": [
      "Scramble eggs, add rice, season and toss."
    ],
    "nutrition": {
      "calories": 350,
      "protein": 12,
      "carbs": 50,
      "fat": 10
    }
  },
  {
    "id": 16,
    "title": "Tomato Soup",
    "description": "French classic made simple at home.",
    "cuisine": "French",
    "difficulty": "easy",
    "time": 30,
    "servings": 3,
    "dietary": [
      "vegetarian",
      "gluten-free"
    ],
    "keyIngredients": [
      "tomato",
      "onion"
    ],
    "allIngredients": [
      "onion",
      "garlic",
      "butter",
      "tomato",
      "salt",
      "stock",
      "cream"
    ],
    "ingredients": [
      "6 tomatoes",
      "1 onion",
      "2 cloves garlic",
      "2 cups stock",
      "2 tbsp cream",
      "1 tbsp butter",
      "salt"
    ],
    "steps": [
      "Saut\u00e9 aromatics, add tomatoes & stock.",
      "Simmer and blend.",
      "Finish with cream."
    ],
    "nutrition": {
      "calories": 350,
      "protein": 12,
      "carbs": 50,
      "fat": 10
    }
  },
  {
    "id": 17,
    "title": "Paneer Butter Masala",
    "description": "Indian classic made simple at home.",
    "cuisine": "Indian",
    "difficulty": "medium",
    "time": 35,
    "servings": 3,
    "dietary": [
      "vegetarian",
      "gluten-free"
    ],
    "keyIngredients": [
      "cheese",
      "tomato"
    ],
    "allIngredients": [
      "garlic",
      "ginger",
      "cheese",
      "butter",
      "garam masala",
      "tomato",
      "onion",
      "paneer",
      "cream"
    ],
    "ingredients": [
      "300 g paneer",
      "4 tomatoes",
      "1/2 cup cream",
      "2 tbsp butter",
      "1 onion",
      "spices as listed"
    ],
    "steps": [
      "Cook onion-tomato masala.",
      "Blend smooth, add paneer & cream."
    ],
    "nutrition": {
      "calories": 350,
      "protein": 12,
      "carbs": 50,
      "fat": 10
    }
  },
  {
    "id": 18,
    "title": "Miso Soup",
    "description": "Japanese classic made simple at home.",
    "cuisine": "Japanese",
    "difficulty": "easy",
    "time": 15,
    "servings": 2,
    "dietary": [
      "gluten-free"
    ],
    "keyIngredients": [
      "tofu"
    ],
    "allIngredients": [
      "tofu",
      "miso",
      "water",
      "spring onion",
      "seaweed"
    ],
    "ingredients": [
      "100 g tofu",
      "2 tbsp miso",
      "spring onion",
      "seaweed",
      "3 cups water"
    ],
    "steps": [
      "Simmer water, whisk in miso, add tofu & seaweed."
    ],
    "nutrition": {
      "calories": 350,
      "protein": 12,
      "carbs": 50,
      "fat": 10
    }
  },
  {
    "id": 19,
    "title": "Banana Smoothie",
    "description": "American classic made simple at home.",
    "cuisine": "American",
    "difficulty": "easy",
    "time": 5,
    "servings": 1,
    "dietary": [
      "vegetarian",
      "gluten-free"
    ],
    "keyIngredients": [
      "banana",
      "milk"
    ],
    "allIngredients": [
      "banana",
      "honey",
      "milk"
    ],
    "ingredients": [
      "1 banana",
      "1 cup milk",
      "1 tsp honey"
    ],
    "steps": [
      "Blend all until smooth."
    ],
    "nutrition": {
      "calories": 350,
      "protein": 12,
      "carbs": 50,
      "fat": 10
    }
  },
  {
    "id": 20,
    "title": "Stir-fry Tofu & Veg",
    "description": "Thai classic made simple at home.",
    "cuisine": "Thai",
    "difficulty": "medium",
    "time": 20,
    "servings": 2,
    "dietary": [
      "vegan",
      "gluten-free"
    ],
    "keyIngredients": [
      "tofu",
      "broccoli"
    ],
    "allIngredients": [
      "broccoli",
      "tofu",
      "bell pepper",
      "garlic",
      "soy sauce",
      "ginger",
      "oil"
    ],
    "ingredients": [
      "200 g tofu",
      "2 cups broccoli",
      "1 bell pepper",
      "2 tbsp soy sauce",
      "2 cloves garlic",
      "1 tsp ginger",
      "1 tbsp oil"
    ],
    "steps": [
      "Sear tofu, stir-fry veg, toss with sauce."
    ],
    "nutrition": {
      "calories": 350,
      "protein": 12,
      "carbs": 50,
      "fat": 10
    }
  },
  {
    "id": 21,
    "title": "Fish Tacos",
    "description": "Mexican classic made simple at home.",
    "cuisine": "Mexican",
    "difficulty": "easy",
    "time": 25,
    "servings": 3,
    "dietary": [],
    "keyIngredients": [
      "fish",
      "lemon"
    ],
    "allIngredients": [
      "tortillas",
      "cabbage",
      "lemon",
      "spices",
      "fish",
      "yogurt",
      "white fish"
    ],
    "ingredients": [
      "6 tortillas",
      "300 g fish",
      "1 lemon",
      "cabbage slaw",
      "yogurt sauce"
    ],
    "steps": [
      "Cook fish, assemble tacos with slaw and sauce."
    ],
    "nutrition": {
      "calories": 350,
      "protein": 12,
      "carbs": 50,
      "fat": 10
    }
  }
];