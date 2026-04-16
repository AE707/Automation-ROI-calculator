import { useState } from 'react';

interface ROISummaryTableProps {
  kpiEHR: number;
  kpiOER: number;
  kpiPVI: number;
  monthlyValue: number;
  annualValue: number;
  teamCostPerMonth: number;
  onTeamCostChange: (value: number) => void;
  netROIMonthly: number;
  netROIAnnual: number;
}

export default function ROISummaryTable({
  kpiEHR,
  kpiOER,
  kpiPVI,
  monthlyValue,
  annualValue,
  teamCostPerMonth,
  onTeamCostChange,
  netROIMonthly,
  netROIAnnual,
}: ROISummaryTableProps) {
  const [isEditingTeamCost, setIsEditingTeamCost] = useState(false);
  const [teamCostInput, setTeamCostInput] = useState(teamCostPerMonth.toString());

  const formatCurrency = (num: number, showParens = false) => {
    const formatted = new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(Math.abs(num));

    if (showParens && num < 0) {
      return `(${formatted})`;
    }
    return formatted;
  };

  const handleTeamCostBlur = () => {
    const numValue = parseFloat(teamCostInput);
    if (!isNaN(numValue) && numValue >= 0) {
      onTeamCostChange(numValue);
    } else {
      setTeamCostInput(teamCostPerMonth.toString());
    }
    setIsEditingTeamCost(false);
  };

  const handleTeamCostKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleTeamCostBlur();
    } else if (e.key === 'Escape') {
      setTeamCostInput(teamCostPerMonth.toString());
      setIsEditingTeamCost(false);
    }
  };

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = parseFloat(e.target.value);
    onTeamCostChange(newValue);
    setTeamCostInput(newValue.toString());
  };

  return (
    <div className="space-y-6">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-600">
              <th className="text-left py-3 px-4 text-slate-400 text-sm font-semibold">KPI</th>
              <th className="text-right py-3 px-4 text-slate-400 text-sm font-semibold">MONTHLY</th>
              <th className="text-right py-3 px-4 text-slate-400 text-sm font-semibold">ANNUALIZED</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-slate-600 hover:bg-slate-600/50">
              <td className="py-3 px-4 text-slate-300">Engineering hours reclaimed</td>
              <td className="text-right py-3 px-4 text-emerald-400 font-semibold">
                {formatCurrency(kpiEHR)}
              </td>
              <td className="text-right py-3 px-4 text-slate-300">
                {formatCurrency(kpiEHR * 12)}
              </td>
            </tr>
            <tr className="border-b border-slate-600 hover:bg-slate-600/50">
              <td className="py-3 px-4 text-slate-300">Operational error reduction</td>
              <td className="text-right py-3 px-4 text-blue-400 font-semibold">
                {formatCurrency(kpiOER)}
              </td>
              <td className="text-right py-3 px-4 text-slate-300">
                {formatCurrency(kpiOER * 12)}
              </td>
            </tr>
            <tr className="border-b border-slate-600 hover:bg-slate-600/50">
              <td className="py-3 px-4 text-slate-300">Process velocity improvement</td>
              <td className="text-right py-3 px-4 text-amber-400 font-semibold">
                {formatCurrency(kpiPVI)}
              </td>
              <td className="text-right py-3 px-4 text-slate-300">
                {formatCurrency(kpiPVI * 12)}
              </td>
            </tr>
            <tr className="border-b border-slate-600 hover:bg-slate-600/50 font-semibold">
              <td className="py-3 px-4 text-slate-300">Total value created</td>
              <td className="text-right py-3 px-4 text-slate-100">
                {formatCurrency(monthlyValue)}
              </td>
              <td className="text-right py-3 px-4 text-slate-100">
                {formatCurrency(annualValue)}
              </td>
            </tr>
            <tr className="border-b border-slate-600 hover:bg-slate-600/50">
              <td className="py-3 px-4">
                <div className="flex items-center gap-3">
                  <span className="text-slate-300">Team cost</span>
                  <span className="text-slate-400 text-xs">{teamCostPerMonth}K/mo</span>
                </div>
              </td>
              <td className="text-right py-3 px-4">
                <span className="text-red-400 font-semibold">
                  {formatCurrency(-(teamCostPerMonth * 1000), true)}
                </span>
              </td>
              <td className="text-right py-3 px-4">
                <span className="text-red-400 font-semibold">
                  {formatCurrency(-(teamCostPerMonth * 12 * 1000), true)}
                </span>
              </td>
            </tr>
            <tr className="bg-gradient-to-r from-emerald-900/30 to-emerald-800/20 border-t-2 border-emerald-600">
              <td className="py-3 px-4 font-bold text-emerald-300">Net ROI</td>
              <td className="text-right py-3 px-4 text-emerald-400 font-bold text-lg">
                {formatCurrency(netROIMonthly)}
              </td>
              <td className="text-right py-3 px-4 text-emerald-400 font-bold text-lg">
                {formatCurrency(netROIAnnual)}
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Team Cost Slider */}
      <div className="bg-slate-600/50 rounded-lg p-4 border border-slate-600">
        <div className="flex justify-between items-center mb-3">
          <label className="text-slate-300 text-sm font-medium">Team cost adjustment</label>
          <div
            className="text-slate-200 font-semibold cursor-pointer hover:text-emerald-400 transition-colors"
            onClick={() => setIsEditingTeamCost(true)}
          >
            {isEditingTeamCost ? (
              <input
                type="number"
                value={teamCostInput}
                onChange={(e) => setTeamCostInput(e.target.value)}
                onBlur={handleTeamCostBlur}
                onKeyDown={handleTeamCostKeyDown}
                autoFocus
                className="w-20 px-2 py-1 bg-slate-600 text-slate-100 rounded border border-slate-500 text-right"
                min="0"
                step="1"
              />
            ) : (
              <span>{teamCostPerMonth}K/mo</span>
            )}
          </div>
        </div>
        <input
          type="range"
          min="0"
          max="500"
          step="1"
          value={teamCostPerMonth}
          onChange={handleSliderChange}
          className="w-full h-2 bg-slate-500 rounded-lg appearance-none cursor-pointer accent-blue-500"
          style={{
            background: `linear-gradient(to right, rgb(59, 130, 246) 0%, rgb(59, 130, 246) ${
              (teamCostPerMonth / 500) * 100
            }%, rgb(71, 85, 105) ${(teamCostPerMonth / 500) * 100}%, rgb(71, 85, 105) 100%)`,
          }}
        />
      </div>
    </div>
  );
}
