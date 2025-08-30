import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Smart Recipe Genie",
  description: "Photo-to-ingredients + recipe matcher with filters, ratings & favorites",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="container py-6">
          <header className="flex items-center justify-between gap-4 mb-6">
            <h1 className="text-2xl font-semibold tracking-tight">🍳 Smart Recipe Genie</h1>
            <a className="btn" href="https://github.com/" target="_blank" rel="noreferrer">Star on GitHub</a>
          </header>
          {children}
          <footer className="mt-10 text-sm text-muted">
            <p>Built for the technical assessment — clean UI, responsive, and deployable on Vercel/Netlify.</p>
          </footer>
        </div>
      </body>
    </html>
  );
}