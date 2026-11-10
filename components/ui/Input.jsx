export default function Input({ label, ...props }) {
  return (
    <div className="flex flex-col gap-1.5 w-full">
      {label && <label className="text-sm font-medium text-ink">{label}</label>}
      <input
        className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
        {...props}
      />
    </div>
  );
}