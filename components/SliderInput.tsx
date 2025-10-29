
import React from 'react';

interface SliderInputProps {
    label: string;
    value: number;
    onChange: (value: number) => void;
    min?: number;
    max?: number;
    step?: number;
    unit?: string;
    description?: string;
}

const SliderInput: React.FC<SliderInputProps> = ({ label, value, onChange, min = 0, max = 100, step = 1, unit = '%', description }) => {
    
    const percentage = ((value - min) / (max - min)) * 100;

    return (
        <div className="w-full">
            <div className="flex justify-between items-center mb-2">
                <div>
                  <label className="font-semibold text-slate-100">{label}</label>
                  {description && <p className="text-xs text-slate-400 mt-1">{description}</p>}
                </div>
                <span className="text-lg font-bold text-emerald-400 bg-slate-700/50 px-3 py-1 rounded-md">
                    {new Intl.NumberFormat('fr-MA', { maximumFractionDigits: unit && unit.trim() === 'MWc' ? 1 : 0 }).format(value)}{unit}
                </span>
            </div>
            <input
                type="range"
                min={min}
                max={max}
                step={step}
                value={value}
                onChange={(e) => onChange(parseFloat(e.target.value))}
                className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer range-lg"
                style={{ background: `linear-gradient(to right, #34d399 ${percentage}%, #475569 ${percentage}%)` }}
            />
        </div>
    );
};

export default SliderInput;
