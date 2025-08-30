export const DIETS = ['vegetarian','vegan','gluten-free','keto','dairy-free'] as const;
export const DIFFICULTY = ['easy','medium','hard'] as const;
export const cuisines = ['Indian','Italian','Mexican','Chinese','American','Mediterranean','Thai','Middle Eastern','French','Japanese'];

export const IngredientSynonyms: Record<string, string[]> = {
  tomato: ['tomato'],
  onion: ['onion'],
  garlic: ['garlic'],
  potato: ['potato'],
  carrot: ['carrot'],
  broccoli: ['broccoli'],
  cauliflower: ['cauliflower'],
  egg: ['egg'],
  milk: ['milk'],
  cheese: ['cheese','cheddar','mozzarella','parmesan'],
  chicken: ['chicken'],
  beef: ['beef'],
  fish: ['fish','salmon','tuna'],
  rice: ['rice'],
  pasta: ['pasta','spaghetti','penne','macaroni'],
  bread: ['bread','bun'],
  mushroom: ['mushroom'],
  bell_pepper: ['bell pepper','capsicum','pepper'],
  spinach: ['spinach'],
  apple: ['apple'],
  banana: ['banana'],
  lemon: ['lemon'],
  ginger: ['ginger'],
  coriander: ['cilantro','coriander'],
  cumin: ['cumin'],
  turmeric: ['turmeric'],
  chili: ['chili','chilli','pepper'],
  eggplant: ['eggplant','aubergine'],
};

export const ALL_INGREDIENTS = Object.keys(IngredientSynonyms);

export function suggestSubstitutions(missing: string[]): string {
  const map: Record<string, string[]> = {
    egg: ['flax egg', 'silken tofu'],
    milk: ['almond milk', 'oat milk', 'soy milk'],
    butter: ['olive oil', 'ghee (not vegan)'],
    wheat_flour: ['rice flour', 'almond flour (keto)'],
    cheese: ['nutritional yeast (vegan)'],
    yogurt: ['coconut yogurt'],
    chicken: ['tofu', 'paneer (not vegan)', 'chickpeas'],
    beef: ['mushrooms', 'lentils'],
    fish: ['tofu', 'tempeh']
  };
  const pairs = missing.flatMap(m => map[m] ? [[m, map[m].join(', ')]] as const : []);
  if (pairs.length === 0) return '';
  return pairs.map(([m, s]) => `${m} → ${s}`).join(' • ');
}