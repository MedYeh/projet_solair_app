
import React, { useState, useMemo, useCallback } from 'react';
import { CostItem, FinancingSource } from './types';
import { INITIAL_COST_ITEMS, INITIAL_FINANCING_SOURCES } from './constants';
import Header from './components/Header';
import Introduction from './components/Introduction';
import CostEstimator from './components/CostEstimator';
import FinancingMixer from './components/FinancingMixer';
import SummaryReport from './components/SummaryReport';

const App: React.FC = () => {
    const [projectSizeMW, setProjectSizeMW] = useState<number>(1.4);
    const [costItems, setCostItems] = useState<CostItem[]>(INITIAL_COST_ITEMS);
    const [financingSources, setFinancingSources] = useState<FinancingSource[]>(INITIAL_FINANCING_SOURCES);
    const [kwhPrice, setKwhPrice] = useState<number>(0.85);
    const [analysisDuration, setAnalysisDuration] = useState<number>(25);

    const totalProjectCost = useMemo(() => costItems.reduce((sum, item) => sum + item.value, 0), [costItems]);

    const handleCostChange = useCallback((id: string, value: number) => {
        setCostItems(prevItems =>
            prevItems.map(item => (item.id === id ? { ...item, value } : item))
        );
    }, []);

    const handleFinancingChange = useCallback((id: string, newPercentage: number) => {
        setFinancingSources(prevSources => {
            const currentSource = prevSources.find(s => s.id === id);
            if (!currentSource) return prevSources;

            const otherSources = prevSources.filter(s => s.id !== id);
            const totalOtherPercentage = otherSources.reduce((sum, s) => sum + s.percentage, 0);

            let newSources = prevSources.map(s => {
                if (s.id === id) {
                    return { ...s, percentage: newPercentage };
                }
                if (totalOtherPercentage > 0) {
                    const proportion = s.percentage / totalOtherPercentage;
                    const newOtherPercentage = (100 - newPercentage) * proportion;
                    return { ...s, percentage: newOtherPercentage };
                }
                // Handle case where other sources are 0
                 return {...s, percentage: (100 - newPercentage) / otherSources.length };
            });

            // Adjust for floating point inaccuracies to ensure sum is exactly 100
            const total = newSources.reduce((sum, s) => sum + s.percentage, 0);
            const difference = 100 - total;
            if (difference !== 0) {
                const sourceToAdjust = newSources.find(s => s.id !== id) || newSources[0];
                 const indexToAdjust = newSources.findIndex(s => s.id === sourceToAdjust.id);
                 if(indexToAdjust !== -1) {
                    newSources[indexToAdjust].percentage += difference;
                 }
            }

            return newSources;
        });
    }, []);
    
    return (
        <div className="min-h-screen bg-slate-900 text-slate-200">
            <Header />
            <main className="container mx-auto px-4 py-8 md:py-12">
                <Introduction />

                <div className="space-y-12 md:space-y-16">
                    <CostEstimator 
                        projectSizeMW={projectSizeMW}
                        setProjectSizeMW={setProjectSizeMW}
                        totalProjectCost={totalProjectCost}
                        costItems={costItems}
                        onCostChange={handleCostChange}
                    />

                    <FinancingMixer 
                        financingSources={financingSources}
                        onFinancingChange={handleFinancingChange}
                    />
                    
                    <SummaryReport
                        projectSizeMW={projectSizeMW}
                        totalProjectCost={totalProjectCost}
                        costItems={costItems}
                        financingSources={financingSources}
                        kwhPrice={kwhPrice}
                        onKwhPriceChange={setKwhPrice}
                        analysisDuration={analysisDuration}
                        onAnalysisDurationChange={setAnalysisDuration}
                    />
                </div>
            </main>
            <footer className="text-center py-6 text-slate-500 text-sm">
                <p>&copy; {new Date().getFullYear()} Shams Power. Tous droits réservés.</p>
            </footer>
        </div>
    );
};

export default App;