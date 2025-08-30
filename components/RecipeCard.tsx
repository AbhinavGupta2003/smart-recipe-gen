'use client';
import { Recipe } from '@/data/recipes';
import { Stars } from '@/components/Stars';

export function RecipeCard({
  recipe, score, missing, onOpen, onToggleFavorite, isFavorite, onRate, rating, compact
}: {
  recipe: Recipe;
  score?: number;
  missing?: string[];
  onOpen?: () => void;
  onToggleFavorite?: () => void;
  isFavorite?: boolean;
  onRate?: (stars: number) => void;
  rating?: number;
  compact?: boolean;
}) {
  return (
    <div className="card p-4 flex flex-col gap-3">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-base font-semibold">{recipe.title}</div>
          <div className="text-xs text-muted">{recipe.cuisine} • {recipe.time} min • {recipe.difficulty}</div>
        </div>
        <button className="badge" onClick={onToggleFavorite} title="save">
          {isFavorite ? '♥ Saved' : '♡ Save'}
        </button>
      </div>
      {!compact && <p className="text-sm text-white/80 line-clamp-3">{recipe.description}</p>}
      <div className="flex flex-wrap gap-2">
        {recipe.dietary.map(d => <span key={d} className="badge">{d}</span>)}
      </div>
      {typeof score === 'number' && (
        <div className="text-xs text-muted">Match score: {(score*100).toFixed(0)}% {missing && missing.length>0 && (
          <span className="ml-2">Missing: {missing.join(', ')}</span>
        )}</div>
      )}
      <Stars value={rating ?? 0} onChange={onRate} />
      <button className="btn w-full" onClick={onOpen}>View recipe</button>
    </div>
  );
}