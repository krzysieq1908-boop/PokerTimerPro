import { useEffect, useRef, useState } from 'react';
import { Check, Palette } from 'lucide-react';
import { THEMES, ThemeId } from '../theme';

interface ThemePickerProps {
  theme: ThemeId;
  setTheme: (theme: ThemeId) => void;
  /** "classic" is styled with the original zinc palette, "skin" uses the active theme's colour tokens */
  tone: 'classic' | 'skin';
}

export function ThemePicker({ theme, setTheme, tone }: ThemePickerProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const current = THEMES.find(t => t.id === theme)!;

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent | TouchEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('touchstart', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('touchstart', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const isClassic = tone === 'classic';

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen(o => !o)}
        aria-haspopup="menu"
        aria-expanded={open}
        title="Appearance"
        className={
          isClassic
            ? 'p-2 hover:bg-white/10 rounded-lg transition-colors text-zinc-400 hover:text-white flex items-center gap-2'
            : 'btn h-8 px-2.5 flex items-center gap-2 whitespace-nowrap'
        }
      >
        <Palette size={isClassic ? 20 : 14} />
        {!isClassic && <span className="hidden sm:inline">{current.label}</span>}
      </button>

      {open && (
        <div
          role="menu"
          aria-label="Appearance"
          className={`absolute right-0 top-full mt-2 w-64 z-[60] p-1 ${
            isClassic
              ? 'bg-[#141414] border border-white/10 rounded-xl shadow-2xl'
              : 'bg-ink-2 border border-rule shadow-2xl'
          }`}
        >
          {THEMES.map(t => {
            const active = t.id === theme;
            return (
              <button
                key={t.id}
                role="menuitemradio"
                aria-checked={active}
                onClick={() => {
                  setTheme(t.id);
                  setOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 text-left transition-colors ${
                  isClassic
                    ? `rounded-lg ${active ? 'bg-white/10 text-white' : 'text-zinc-400 hover:bg-white/5 hover:text-white'}`
                    : `${active ? 'bg-ink-3 text-paper' : 'text-muted hover:bg-ink-3 hover:text-paper'}`
                }`}
              >
                <span className="flex shrink-0 border border-white/20" aria-hidden>
                  {t.swatch.map((c, i) => (
                    <span key={i} className="w-3.5 h-6" style={{ background: c }} />
                  ))}
                </span>
                <span className="flex-1 min-w-0">
                  <span className={`block text-sm leading-tight ${isClassic ? 'font-medium' : 'font-plexmono uppercase tracking-[0.12em] text-[12px]'}`}>
                    {t.label}
                  </span>
                  <span className="block text-xs opacity-60 leading-tight mt-0.5 truncate">{t.note}</span>
                </span>
                {active && <Check size={14} />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
