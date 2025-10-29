
import React from 'react';
import { FinancingSource } from '../types';
import EstimatorStep from './EstimatorStep';
import SliderInput from './SliderInput';
import PieChartComponent from './PieChartComponent';

interface FinancingMixerProps {
    financingSources: FinancingSource[];
    onFinancingChange: (id: string, percentage: number) => void;
}

const FinancingMixer: React.FC<FinancingMixerProps> = ({ financingSources, onFinancingChange }) => {
    const totalPercentage = financingSources.reduce((sum, item) => sum + item.percentage, 0);

    return (
        <EstimatorStep step={2} title="Mix de Financement">
            <div className="grid md:grid-cols-2 gap-8 items-center">
                <div className="space-y-6">
                    <p className="text-slate-300">Définissez la structure de financement de votre projet. La somme doit être égale à 100%.</p>
                    {financingSources.map(source => (
                         <div key={source.id} className="p-4 bg-slate-800/40 rounded-lg border border-slate-700">
                            <SliderInput 
                                label={source.name}
                                value={source.percentage}
                                onChange={(value) => onFinancingChange(source.id, value)}
                                unit="%"
                            />
                        </div>
                    ))}
                    <div className="text-right font-bold text-lg pt-2">
                        Total Réparti : 
                        <span className={`ml-2 px-3 py-1 rounded ${totalPercentage.toFixed(1) === '100.0' ? 'text-emerald-300 bg-emerald-900/50' : 'text-red-400 bg-red-900/50'}`}>
                           {totalPercentage.toFixed(1)}%
                        </span>
                    </div>
                </div>
                <div className="h-64 md:h-80 w-full flex items-center justify-center">
                    <PieChartComponent data={financingSources} />
                </div>
            </div>
        </EstimatorStep>
    );
};

export default FinancingMixer;
