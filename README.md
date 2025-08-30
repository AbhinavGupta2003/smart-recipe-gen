# Smart Recipe Genie (Not a clone)

A clean, mobile‑first recipe matcher inspired by the idea of *Smart Recipe Generator*, but built to satisfy the technical assessment spec with a distinct UI and a different architecture (no paid AI required).

## Highlights

- 📸 **Ingredient recognition from images** — on-device using TensorFlow.js MobileNet (no keys).
- 🧪 **Recipe matching algorithm** — overlap-based score with filters for time, difficulty, cuisine, and dietary tags.
- 🥗 **20+ curated recipes** — with ingredients, steps, and basic nutrition per serving.
- 🔁 **Substitutions** — common swaps suggested for missing/sensitive ingredients.
- ⭐ **Ratings & Favorites** — saved locally; simple content‑based suggestions.
- 📱 **Responsive UI** — Tailwind, dark theme, accessible controls.
- 🚀 **One‑click deploy** — Vercel / Netlify.

## Quickstart

```bash
# 1) Install
pnpm i   # or: npm i

# 2) Run in dev
pnpm dev # or: npm run dev

# 3) Build & start
pnpm build && pnpm start
```

Open http://localhost:3000

## Deploy

- **Vercel**: Import repo → Framework preset: *Next.js* → Deploy.
- **Netlify**: Build command: `next build` → Publish directory: `.next` → Add Next on Netlify adapter if desired.

## Optional: External Vision API

If you want server‑side recognition (instead of the built‑in TF.js MobileNet), add `HF_TOKEN` to `.env` and implement the call in an API route (left as an exercise stub).

## Tech decisions

- **Client‑side TF.js** keeps the app free and avoids rate limits/keys.
- **Static recipes JSON** ensures predictable results for evaluators.
- **LocalStorage** is sufficient for demo favorites/ratings; a DB can be added later.