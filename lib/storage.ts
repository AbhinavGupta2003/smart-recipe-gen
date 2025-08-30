'use client';
import { useEffect, useMemo, useState } from 'react';
import { Recipe } from '@/data/recipes';

type Store = {
  favorites: number[];
  ratings: Record<number, number>;
  toggleFavorite: (id: number) => void;
  rate: (id: number, stars: number) => void;
  suggest: (all: Recipe[]) => Recipe[];
};

export function useLocalStore(): Store {
  const [favorites, setFavorites] = useState<number[]>([]);
  const [ratings, setRatings] = useState<Record<number, number>>({});

  useEffect(() => {
    try {
      const f = localStorage.getItem('sr_favorites');
      const r = localStorage.getItem('sr_ratings');
      if (f) setFavorites(JSON.parse(f));
      if (r) setRatings(JSON.parse(r));
    } catch {}
  }, []);

  useEffect(() => { localStorage.setItem('sr_favorites', JSON.stringify(favorites)) }, [favorites]);
  useEffect(() => { localStorage.setItem('sr_ratings', JSON.stringify(ratings)) }, [ratings]);

  function toggleFavorite(id: number) {
    setFavorites(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  }
  function rate(id: number, stars: number) {
    setRatings(prev => ({ ...prev, [id]: stars }));
  }
  function suggest(all: Recipe[]): Recipe[] {
    // Very simple content-based suggestions: prefer cuisines/ingredients you rated highly
    const liked = all.filter(r => ratings[r.id] >= 4 || favorites.includes(r.id));
    const likedCuisines = new Set(liked.map(r => r.cuisine));
    const likedIngredients = new Set(liked.flatMap(r => r.keyIngredients));
    const scored = all.map(r => {
      let s = 0;
      if (likedCuisines.has(r.cuisine)) s += 1;
      if (r.keyIngredients.some(i => likedIngredients.has(i))) s += 1;
      s += (ratings[r.id] || 0) * 0.2;
      s += favorites.includes(r.id) ? 0.5 : 0;
      return { r, s };
    }).sort((a,b) => b.s - a.s);
    return scored.map(x => x.r).filter(r => !liked.includes(r));
  }

  return { favorites, ratings, toggleFavorite, rate, suggest };
}