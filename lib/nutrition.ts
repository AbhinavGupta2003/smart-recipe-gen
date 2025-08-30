import { Recipe } from '@/data/recipes';

export function adjustServings(recipe: Recipe, servings: number) {
  function scaleStr(s: string) {
    return s.replace(/\b(\d+(?:\.\d+)?)\b/g, (m) => {
      const n = parseFloat(m);
      const scaled = Math.round((n * servings / recipe.servings) * 100) / 100;
      return String(scaled);
    });
  }
  return {
    ...recipe,
    ingredients: recipe.ingredients.map(scaleStr),
    nutrition: {
      calories: Math.round(recipe.nutrition.calories * servings / recipe.servings),
      protein: Math.round(recipe.nutrition.protein * servings / recipe.servings),
      carbs: Math.round(recipe.nutrition.carbs * servings / recipe.servings),
      fat: Math.round(recipe.nutrition.fat * servings / recipe.servings),
    }
  }
}