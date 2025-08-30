'use client';
import { useMemo, useState } from 'react';
import { ALL_INGREDIENTS } from '@/lib/substitutions';

export function IngredientSelector({ value, onChange }: { value: string[]; onChange: (v: string[]) => void }) {
  const [text, setText] = useState('');
  const suggestions = useMemo(() => {
    const q = text.toLowerCase().trim();
    return q.length < 1 ? ALL_INGREDIENTS.slice(0, 20) : ALL_INGREDIENTS.filter(x => x.includes(q)).slice(0, 12);
  }, [text]);

  function add(i: string) {
    if (!value.includes(i)) onChange([...value, i]);
    setText('');
  }
  function remove(i: string) {
    onChange(value.filter(v => v !== i));
  }

  return (
    <div className="space-y-2">
      <div className="font-medium">Type or pick ingredients</div>
      <input
        className="input w-full"
        placeholder="e.g., tomato, onion, egg, rice…"
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => { if (e.key === 'Enter' && text.trim()) add(text.trim().toLowerCase()) }}
      />
      <div className="flex flex-wrap gap-2">
        {value.map(v => (
          <span key={v} className="badge">
            {v} <button className="ml-2 text-muted hover:text-white" onClick={() => remove(v)}>✕</button>
          </span>
        ))}
      </div>
      <div className="text-xs text-muted">Quick picks</div>
      <div className="flex flex-wrap gap-2">
        {suggestions.map(s => (
          <button key={s} className="badge hover:bg-white/20" onClick={() => add(s)}>{s}</button>
        ))}
      </div>
    </div>
  );
}