
import React from 'react';
import SliderInput from './SliderInput';
import { TOTAL_OPEX, ANNUAL_PRODUCTION_MWH, TrendingUpIcon } from '../constants';

interface ProfitabilitySectionProps {
    totalProjectCost: number;
    kwhPrice: number;
    onKwhPriceChange: (value: number) => void;
    analysisDuration: number;
    onAnalysisDurationChange: (value: number) => void;
}

const formatCurrency = (value: number) => new Intl.NumberFormat('fr-MA', { style: 'currency', currency: 'MAD', minimumFractionDigits: 0 }).format(value);

const KpiCard: React.FC<{title: string, value: string, description: string}> = ({ title, value, description }) => (
    <div className="bg-slate-900/50 p-4 rounded-lg text-center flex flex-col">
        <h6 className="text-sm font-semibold text-slate-400">{title}</h6>
        <p className="text-xl lg:text-2xl font-bold text-emerald-300 my-1 flex-grow break-words">{value}</p>
        <p className="text-xs text-slate-500">{description}</p>
    </div>
);


const ProfitabilitySection: React.FC<ProfitabilitySectionProps> = ({
    totalProjectCost,
    kwhPrice,
    onKwhPriceChange,
    analysisDuration,
    onAnalysisDurationChange,
}) => {
    const annualRevenue = ANNUAL_PRODUCTION_MWH * 1000 * kwhPrice;
    const annualProfit = annualRevenue - TOTAL_OPEX;
    const paybackPeriod = totalProjectCost > 0 && annualProfit > 0 ? totalProjectCost / annualProfit : 0;
    const totalProfit = (annualProfit * analysisDuration) - totalProjectCost;

    return (
        <div className="bg-slate-800/40 p-6 rounded-lg border border-slate-700">
            <div className="flex items-center mb-6">
                 <TrendingUpIcon className="w-8 h-8 mr-4 text-green-400"/>
                <h4 className="text-xl font-bold text-green-300">Analyse de Rentabilité Prévisionnelle</h4>
            </div>

            {/* Interactive Sliders */}
            <div className="grid md:grid-cols-2 gap-6 mb-8 p-4 bg-slate-900/40 rounded-lg">
                <SliderInput
                    label="Prix de Vente de l'Électricité"
                    value={kwhPrice}
                    onChange={onKwhPriceChange}
                    min={0.5}
                    max={1.5}
                    step={0.01}
                    unit=" MAD/kWh"
                    description="Tarif de rachat ou de vente de l'énergie produite."
                />
                <SliderInput
                    label="Durée d'Analyse du Projet"
                    value={analysisDuration}
                    onChange={onAnalysisDurationChange}
                    min={10}
                    max={30}
                    step={1}
                    unit=" ans"
                    description="Période sur laquelle la rentabilité est calculée."
                />
            </div>

            {/* KPIs */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <KpiCard 
                    title="Revenu Annuel Brut"
                    value={formatCurrency(annualRevenue)}
                    description={`Basé sur ${kwhPrice.toFixed(2)} MAD/kWh`}
                />
                 <KpiCard 
                    title="Bénéfice Opérationnel Annuel"
                    value={formatCurrency(annualProfit)}
                    description="Revenu après déduction de l'OPEX"
                />
                 <KpiCard 
                    title="Période de Recouvrement"
                    value={paybackPeriod > 0 ? `${paybackPeriod.toFixed(1)} ans` : "N/A"}
                    description="Temps pour récupérer l'investissement initial"
                />
                 <KpiCard 
                    title="Bénéfice Total sur la Période"
                    value={formatCurrency(totalProfit)}
                    description={`Bénéfice net sur ${analysisDuration} ans`}
                />
            </div>
        </div>
    );
};

export default ProfitabilitySection;