
import React from 'react';
import { CostItem } from '../types';
import EstimatorStep from './EstimatorStep';
import SliderInput from './SliderInput';

interface CostEstimatorProps {
    projectSizeMW: number;
    setProjectSizeMW: (value: number) => void;
    totalProjectCost: number;
    costItems: CostItem[];
    onCostChange: (id: string, value: number) => void;
}

const CostEstimator: React.FC<CostEstimatorProps> = ({ projectSizeMW, setProjectSizeMW, totalProjectCost, costItems, onCostChange }) => {
    
    return (
        <EstimatorStep step={1} title="Estimation de l'Investissement (CAPEX)">
            <div className="space-y-8">
                <div className="p-4 bg-slate-900/60 rounded-lg">
                    <SliderInput 
                        label="Taille du Projet (Puissance Crête)"
                        value={projectSizeMW}
                        onChange={setProjectSizeMW}
                        min={1}
                        max={100}
                        step={0.1}
                        unit=" MWc"
                        description="Ajustez la puissance totale de l'installation. La taille initiale est de 1.4 MWc (Projet Oulmess)."
                    />
                     <div className="mt-4 text-center">
                        <p className="text-slate-300">Coût Total Estimé du Projet (CAPEX):</p>
                        <p className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-amber-500 tracking-tight">
                            {new Intl.NumberFormat('fr-MA', { style: 'currency', currency: 'MAD', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(totalProjectCost)}
                        </p>
                    </div>
                </div>

                <div className="space-y-6">
                    <p className="text-slate-300">Ajustez le coût de chaque catégorie d'investissement pour le projet.</p>
                    {costItems.map(item => (
                        <div key={item.id} className="p-4 bg-slate-800/40 rounded-lg border border-slate-700">
                             <SliderInput 
                                label={item.name}
                                value={item.value}
                                onChange={(value) => onCostChange(item.id, value)}
                                description={item.description}
                                min={0}
                                max={10000000}
                                step={50000}
                                unit=" MAD"
                            />
                        </div>
                    ))}
                </div>
            </div>
        </EstimatorStep>
    );
};

export default CostEstimator;
