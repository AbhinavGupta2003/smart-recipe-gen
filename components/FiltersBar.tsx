'use client';
import { type MatchFilters } from '@/lib/algorithm';
import { DIETS, DIFFICULTY, cuisines } from '@/lib/substitutions';

export function FiltersBar({ value, onChange }: { value: MatchFilters; onChange: (v: MatchFilters) => void }) {
  return (
    <div className="grid md:grid-cols-4 gap-4">
      <div>
        <label className="text-sm text-muted">Max cooking time</label>
        <input
          type="range"
          min={10}
          max={120}
          step={5}
          value={value.maxTime}
          onChange={e => onChange({ ...value, maxTime: Number(e.target.value) })}
          className="w-full"
        />
        <div className="text-sm">{value.maxTime} min</div>
      </div>
      <div>
        <label className="text-sm text-muted">Difficulty</label>
        <select className="input w-full" value={value.difficulty}
          onChange={e => onChange({ ...value, difficulty: e.target.value as any })}>
          <option value="any">Any</option>
          {DIFFICULTY.map(d => <option key={d} value={d}>{d}</option>)}
        </select>
      </div>
      <div>
        <label className="text-sm text-muted">Dietary</label>
        <div className="flex flex-wrap gap-2">
          {DIETS.map(d => (
            <label key={d} className="badge cursor-pointer">
              <input type="checkbox"
                checked={value.diets.includes(d)}
                onChange={e => {
                  const set = new Set(value.diets);
                  e.target.checked ? set.add(d) : set.delete(d);
                  onChange({ ...value, diets: Array.from(set) });
                }}
                className="mr-2 accent-primary" />
              {d}
            </label>
          ))}
        </div>
      </div>
      <div>
        <label className="text-sm text-muted">Cuisine</label>
        <select className="input w-full" value={value.cuisine}
          onChange={e => onChange({ ...value, cuisine: e.target.value as any })}>
          <option value="any">Any</option>
          {cuisines.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>
    </div>
  );
}