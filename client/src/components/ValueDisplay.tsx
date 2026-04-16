interface ValueDisplayProps {
  label: string;
  value: number;
}

export default function ValueDisplay({ label, value }: ValueDisplayProps) {
  const formatValue = (num: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(num);
  };

  return (
    <div className="flex flex-col items-center justify-center py-6">
      <p className="text-slate-400 text-xs font-bold tracking-widest mb-3">{label}</p>
      <p className="text-emerald-400 text-4xl font-bold">{formatValue(value)}</p>
    </div>
  );
}
