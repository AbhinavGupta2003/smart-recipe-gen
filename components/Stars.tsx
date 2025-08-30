'use client';
export function Stars({ value, onChange }: { value: number, onChange?: (v: number) => void }) {
  const stars = [1,2,3,4,5];
  return (
    <div className="flex items-center gap-1">
      {stars.map(s => (
        <button key={s} aria-label={`${s} stars`}
          onClick={() => onChange?.(s)}
          className={s <= value ? 'text-yellow-400 text-xl' : 'text-white/30 text-xl'}>★</button>
      ))}
    </div>
  );
}