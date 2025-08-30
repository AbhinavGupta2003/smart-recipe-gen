'use client';
import { useEffect, useRef, useState } from 'react';
import '@tensorflow/tfjs';
import * as mobilenet from '@tensorflow-models/mobilenet';
import { IngredientSynonyms } from '@/lib/substitutions';

type Props = { onRecognized: (items: string[]) => void };

export default function ImageRecognizer({ onRecognized }: Props) {
  const [model, setModel] = useState<mobilenet.MobileNet | null>(null);
  const [busy, setBusy] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [preview, setPreview] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    mobilenet.load({ version: 2, alpha: 1.0 }).then(m => { if (mounted) setModel(m) });
    return () => { mounted = false };
  }, []);

  async function handleFile(file: File) {
    const url = URL.createObjectURL(file);
    setPreview(url);
    if (!model) return;
    setBusy(true);
    try {
      const img = document.createElement('img');
      img.src = url;
      await new Promise(res => { img.onload = res; });
      const preds = await model.classify(img);
      // Map predictions to known ingredient names using synonyms
      const labels = preds.map(p => p.className.toLowerCase());
      const mapped = mapToIngredients(labels);
      onRecognized(mapped);
    } catch (e) {
      console.error(e);
      onRecognized([]);
    } finally {
      setBusy(false);
    }
  }

  function mapToIngredients(labels: string[]): string[] {
    const out = new Set<string>();
    for (const label of labels) {
      for (const [ingredient, synonyms] of Object.entries(IngredientSynonyms)) {
        for (const syn of synonyms) {
          if (label.includes(syn)) out.add(ingredient);
        }
      }
    }
    return Array.from(out);
  }

  return (
    <div className="p-3 border border-white/10 rounded-xl">
      <div className="flex items-center justify-between gap-3">
        <div>
          <div className="font-medium">Ingredient recognition (image)</div>
          <div className="text-xs text-muted">Runs on-device using MobileNet (no API keys).</div>
        </div>
        <button className="btn" onClick={() => inputRef.current?.click()} disabled={busy || !model}>
          {busy ? 'Analyzing…' : 'Upload Photo'}
        </button>
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => { const f = e.target.files?.[0]; if (f) handleFile(f) }}
      />
      {preview && (
        <div className="mt-3">
          <img src={preview} alt="preview" className="rounded-xl max-h-56 object-contain w-full" />
        </div>
      )}
    </div>
  );
}