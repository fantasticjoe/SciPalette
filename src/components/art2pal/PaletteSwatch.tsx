type PaletteSwatchProps = {
  color: string;
  onCopy: (value: string) => void;
};

export function PaletteSwatch({ color, onCopy }: PaletteSwatchProps) {
  return (
    <button
      type="button"
      className="group flex min-h-24 flex-col overflow-hidden rounded-md border border-line bg-white text-left shadow-sm transition-transform duration-200 hover:-translate-y-0.5 hover:border-edge"
      onClick={() => onCopy(color)}
      aria-label={`Copy ${color}`}
    >
      <span className="block flex-1" style={{ backgroundColor: color }} />
      <span className="px-2 py-2 font-mono text-xs font-semibold uppercase text-secondary transition-colors group-hover:text-accent-strong">
        {color}
      </span>
    </button>
  );
}
