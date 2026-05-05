export default function FilterChip({ label, active, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full border px-4 py-2 text-sm transition duration-300 ${
        active
          ? "border-gold/70 bg-gold/15 text-white"
          : "border-white/10 bg-white/5 text-white/70 hover:border-white/20 hover:bg-white/10 hover:text-white"
      }`}
      aria-pressed={active}
    >
      {label}
    </button>
  );
}
