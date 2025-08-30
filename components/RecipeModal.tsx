'use client';
import { RECIPES, Recipe } from '@/data/recipes';
import { useLocalStore } from '@/lib/storage';
import { adjustServings } from '@/lib/nutrition';
import { Stars } from '@/components/Stars';
import { suggestSubstitutions } from '@/lib/substitutions';
import { useEffect, useState } from 'react';

export function RecipeModal({ id, onClose }: { id: number | null; onClose: () => void }) {
  const store = useLocalStore();
  const [servings, setServings] = useState(2);
  useEffect(() => { setServings(2); }, [id]);
  if (id == null) return null;
  const recipe = RECIPES.find(r => r.id === id);
  if (!recipe) return null;
  const scaled = adjustServings(recipe, servings);

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="card max-w-2xl w-full p-5 space-y-4 relative">
        <button onClick={onClose} className="absolute right-3 top-3 text-xl text-muted hover:text-white">✕</button>
        <h3 className="text-xl font-semibold">{recipe.title}</h3>
        <div className="text-sm text-muted">{recipe.cuisine} • {recipe.time} min • {recipe.difficulty}</div>

        <div className="flex items-center gap-3">
          <label className="text-sm">Servings</label>
          <input type="number" className="input w-20" value={servings} min={1} max={10}
            onChange={e => setServings(Math.max(1, Math.min(10, Number(e.target.value) || 1)))} />
          <Stars value={store.ratings[recipe.id] ?? 0} onChange={(s) => store.rate(recipe.id, s)} />
          <button className="badge" onClick={() => store.toggleFavorite(recipe.id)}>
            {store.favorites.includes(recipe.id) ? '♥ Saved' : '♡ Save'}
          </button>
        </div>

        <div>
          <h4 className="font-medium mb-1">Ingredients</h4>
          <ul className="list-disc pl-5 space-y-1">
            {scaled.ingredients.map((i, idx) => <li key={idx}>{i}</li>)}
          </ul>
        </div>

        <div>
          <h4 className="font-medium mb-1">Steps</h4>
          <ol className="list-decimal pl-5 space-y-1">
            {recipe.steps.map((s, idx) => <li key={idx}>{s}</li>)}
          </ol>
        </div>

        <div className="grid md:grid-cols-2 gap-3">
          <div className="p-3 bg-white/5 rounded-xl">
            <div className="text-sm font-medium mb-1">Nutrition (per serving)</div>
            <div className="text-sm text-muted">Calories: {scaled.nutrition.calories} kcal • Protein: {scaled.nutrition.protein} g • Carbs: {scaled.nutrition.carbs} g • Fat: {scaled.nutrition.fat} g</div>
          </div>
          <div className="p-3 bg-white/5 rounded-xl">
            <div className="text-sm font-medium mb-1">Substitutions</div>
            <div className="text-sm text-muted">
              {suggestSubstitutions(recipe.missingSensitive ?? []) || 'No common substitutions needed.'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}