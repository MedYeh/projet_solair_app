
import React from 'react';
import { CostItem, FinancingSource } from '../types';
import EstimatorStep from './EstimatorStep';
import OperationalCosts from './OperationalCosts';
import ProfitabilitySection from './ProfitabilitySection';

interface SummaryReportProps {
    projectSizeMW: number;
    totalProjectCost: number;
    costItems: CostItem[];
    financingSources: FinancingSource[];
    kwhPrice: number;
    onKwhPriceChange: (value: number) => void;
    analysisDuration: number;
    onAnalysisDurationChange: (value: number) => void;
}

const SummaryReport: React.FC<SummaryReportProps> = ({ 
    projectSizeMW, 
    totalProjectCost, 
    costItems, 
    financingSources,
    kwhPrice,
    onKwhPriceChange,
    analysisDuration,
    onAnalysisDurationChange
}) => {
    
    return (
        <EstimatorStep step={3} title="Tableau de Bord Financier">
            <div className="space-y-12">
                {/* Budget Summary */}
                <div className="bg-slate-800/40 p-6 rounded-lg border border-slate-700">
                    <h4 className="text-xl font-bold mb-4 text-emerald-300">Résumé de l'Investissement (CAPEX)</h4>
                    <div className="space-y-4">
                        <div className="flex justify-between items-center">
                            <span className="text-slate-300">Taille du projet:</span>
                            <span className="font-bold text-white">{projectSizeMW.toFixed(1)} MWc</span>
                        </div>
                        <div className="flex justify-between items-center text-lg">
                            <span className="text-slate-300">Coût Total (CAPEX):</span>
                            <span className="font-bold text-yellow-300">
                                {new Intl.NumberFormat('fr-MA', { style: 'currency', currency: 'MAD' }).format(totalProjectCost)}
                            </span>
                        </div>
                        <hr className="border-slate-600"/>
                        <div>
                            <h5 className="font-semibold mb-2 text-slate-200">Répartition des Coûts:</h5>
                            <ul className="space-y-1 text-sm">
                                {costItems.map(item => (
                                    <li key={item.id} className="flex justify-between">
                                        <span className="text-slate-400">{item.name}:</span>
                                        <span className="font-mono text-slate-300">
                                            {new Intl.NumberFormat('fr-MA', { style: 'currency', currency: 'MAD', minimumFractionDigits: 0 }).format(item.value)}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                         <hr className="border-slate-600"/>
                        <div>
                            <h5 className="font-semibold mb-2 text-slate-200">Sources de Financement:</h5>
                            <ul className="space-y-1 text-sm">
                                {financingSources.map(source => (
                                     <li key={source.id} className="flex justify-between">
                                        <span className="text-slate-400">{source.name}:</span>
                                        <span className="font-mono text-slate-300">
                                            {new Intl.NumberFormat('fr-MA', { style: 'currency', currency: 'MAD', minimumFractionDigits: 0 }).format(totalProjectCost * (source.percentage / 100))}
                                            <span className="inline-block w-20 text-right">({source.percentage.toFixed(1)}%)</span>
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Operational Costs */}
                <OperationalCosts />

                {/* Profitability Analysis */}
                <ProfitabilitySection 
                    totalProjectCost={totalProjectCost}
                    kwhPrice={kwhPrice}
                    onKwhPriceChange={onKwhPriceChange}
                    analysisDuration={analysisDuration}
                    onAnalysisDurationChange={onAnalysisDurationChange}
                />

            </div>
        </EstimatorStep>
    );
};

export default SummaryReport;
