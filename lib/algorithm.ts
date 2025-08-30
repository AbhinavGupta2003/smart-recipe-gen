import { RECIPES, Recipe } from '@/data/recipes';

export type MatchFilters = {
  maxTime: number;
  difficulty: 'any' | 'easy' | 'medium' | 'hard';
  diets: string[];
  cuisine: 'any' | string;
};

export function matchRecipes(userIngredients: string[], filters: MatchFilters) {
  const want = new Set(userIngredients.map(x => x.trim().toLowerCase()).filter(Boolean));

  return RECIPES
    .filter(r => r.time <= filters.maxTime)
    .filter(r => filters.difficulty === 'any' ? true : r.difficulty === filters.difficulty)
    .filter(r => filters.cuisine === 'any' ? true : r.cuisine.toLowerCase() === filters.cuisine.toLowerCase())
    .filter(r => filters.diets.length ? filters.diets.every(d => r.dietary.includes(d)) : true)
    .map(r => {
      const needed = new Set(r.keyIngredients.map(x => x.toLowerCase()));
      const have = Array.from(needed).filter(x => want.has(x));
      const missing = Array.from(needed).filter(x => !want.has(x));
      const coverage = have.length / (have.length + missing.length || 1);
      // Slight bonus for additional overlap
      const extra = r.allIngredients.filter(x => want.has(x)).length;
      const score = 0.7 * coverage + 0.3 * Math.min(1, extra / (r.allIngredients.length || 1));
      return { recipe: r, score, missing };
    })
    .filter(x => x.score > 0.2) // reasonable threshold
    .sort((a, b) => b.score - a.score);
}