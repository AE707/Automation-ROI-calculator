interface KPICardProps {
  label: string;
  value: number;
  description: string;
}

export default function KPICard({ label, value, description }: KPICardProps) {
  const formatValue = (num: number) => {
    if (num >= 1000000) {
      return `$${(num / 1000000).toFixed(1)}M`;
    } else if (num >= 1000) {
      return `$${(num / 1000).toFixed(0)}K`;
    }
    return `$${num.toFixed(0)}`;
  };

  return (
    <div className="bg-gradient-to-br from-slate-600 to-slate-700 rounded-lg p-6 border border-slate-500 hover:border-slate-400 transition-colors">
      <p className="text-amber-600 text-xs font-bold tracking-widest mb-2">{label}</p>
      <p className="text-emerald-400 text-3xl font-bold mb-1">
        {formatValue(value)}
      </p>
      <p className="text-slate-300 text-sm">/mo</p>
      <p className="text-slate-400 text-sm mt-4">{description}</p>
    </div>
  );
}
