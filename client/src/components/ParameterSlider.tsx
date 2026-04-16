import { useState } from 'react';

interface ParameterSliderProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min: number;
  max: number;
  unit?: string;
  step?: number;
}

export default function ParameterSlider({
  label,
  value,
  onChange,
  min,
  max,
  unit = '',
  step = 1,
}: ParameterSliderProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [inputValue, setInputValue] = useState(value.toString());

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = parseFloat(e.target.value);
    onChange(newValue);
    setInputValue(newValue.toString());
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };

  const handleInputBlur = () => {
    const numValue = parseFloat(inputValue);
    if (!isNaN(numValue)) {
      const clampedValue = Math.max(min, Math.min(max, numValue));
      onChange(clampedValue);
      setInputValue(clampedValue.toString());
    } else {
      setInputValue(value.toString());
    }
    setIsEditing(false);
  };

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleInputBlur();
    } else if (e.key === 'Escape') {
      setInputValue(value.toString());
      setIsEditing(false);
    }
  };

  const displayValue = step < 1 ? value.toFixed(2) : Math.round(value);

  return (
    <div className="space-y-2">
      <div className="flex justify-between items-baseline">
        <label className="text-slate-300 text-sm">{label}</label>
        <div
          className="text-slate-200 font-semibold cursor-pointer hover:text-emerald-400 transition-colors"
          onClick={() => setIsEditing(true)}
        >
          {isEditing ? (
            <input
              type="number"
              value={inputValue}
              onChange={handleInputChange}
              onBlur={handleInputBlur}
              onKeyDown={handleInputKeyDown}
              autoFocus
              className="w-20 px-2 py-1 bg-slate-600 text-slate-100 rounded border border-slate-500 text-right"
              min={min}
              max={max}
              step={step}
            />
          ) : (
            <span>
              {displayValue}
              {unit && <span className="text-slate-400 ml-1">{unit}</span>}
            </span>
          )}
        </div>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={handleSliderChange}
        className="w-full h-2 bg-slate-600 rounded-lg appearance-none cursor-pointer accent-blue-500"
        style={{
          background: `linear-gradient(to right, rgb(59, 130, 246) 0%, rgb(59, 130, 246) ${
            ((value - min) / (max - min)) * 100
          }%, rgb(71, 85, 105) ${((value - min) / (max - min)) * 100}%, rgb(71, 85, 105) 100%)`,
        }}
      />
    </div>
  );
}
