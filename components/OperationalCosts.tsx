
import React from 'react';
import { PresentationChartBarIcon, WrenchIcon, ShieldCheckIcon } from '../constants';
import { ANNUAL_PRODUCTION_MWH, MAINTENANCE_COSTS, SECURITY_COSTS, TOTAL_OPEX } from '../constants';

const formatCurrency = (value: number) => new Intl.NumberFormat('fr-MA', { style: 'currency', currency: 'MAD', minimumFractionDigits: 0 }).format(value);

const OperationalCosts: React.FC = () => {
    return (
        <div className="bg-slate-800/40 p-6 rounded-lg border border-slate-700">
            <h4 className="text-xl font-bold mb-6 text-amber-300">Estimation des Coûts Opérationnels (OPEX)</h4>
            <div className="grid md:grid-cols-3 gap-6 mb-6">
                
                {/* Production */}
                <div className="bg-slate-900/50 p-4 rounded-lg flex flex-col">
                    <div className="flex items-center mb-2">
                        <PresentationChartBarIcon className="w-6 h-6 mr-3 text-emerald-400"/>
                        <h5 className="font-bold text-lg text-slate-100">Production</h5>
                    </div>
                    <p className="text-sm text-slate-400 flex-grow">Données issues de la simulation PVSyst pour le projet Oulmess.</p>
                    <div className="mt-4 text-right">
                        <p className="text-2xl font-bold text-emerald-300">{new Intl.NumberFormat('fr-FR').format(ANNUAL_PRODUCTION_MWH)} MWh</p>
                        <p className="text-xs text-slate-400">Production Annuelle Estimée</p>
                    </div>
                </div>

                 {/* Maintenance */}
                 <div className="bg-slate-900/50 p-4 rounded-lg flex flex-col">
                    <div className="flex items-center mb-2">
                        <WrenchIcon className="w-6 h-6 mr-3 text-sky-400"/>
                        <h5 className="font-bold text-lg text-slate-100">Maintenance</h5>
                    </div>
                    <div className="text-right mb-3">
                        <p className="text-2xl font-bold text-sky-300">{formatCurrency(MAINTENANCE_COSTS.total)}</p>
                        <p className="text-xs text-slate-400">Budget Annuel Total</p>
                    </div>
                    <hr className="border-slate-700 my-2"/>
                    <ul className="text-xs space-y-1 text-slate-400 flex-grow">
                        {MAINTENANCE_COSTS.items.map(item => (
                             <li key={item.name} className="flex justify-between">
                                <span>{item.name}</span>
                                <span className="font-mono text-slate-300">{formatCurrency(item.cost)}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Sécurité & Environnement */}
                 <div className="bg-slate-900/50 p-4 rounded-lg flex flex-col">
                    <div className="flex items-center mb-2">
                        <ShieldCheckIcon className="w-6 h-6 mr-3 text-yellow-400"/>
                        <h5 className="font-bold text-lg text-slate-100">Sécurité & Environnement</h5>
                    </div>
                     <div className="text-right mb-3">
                        <p className="text-2xl font-bold text-yellow-300">{formatCurrency(SECURITY_COSTS.annual)}</p>
                        <p className="text-xs text-slate-400">Budget Annuel Total</p>
                    </div>
                    <hr className="border-slate-700 my-2"/>
                    <ul className="text-xs space-y-1 text-slate-400 flex-grow">
                        {SECURITY_COSTS.items.map(item => (
                             <li key={item.name} className="flex justify-between">
                                <span>{item.name}</span>
                                <span className="font-mono text-slate-300">{formatCurrency(item.cost)}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            <div className="bg-slate-900/50 p-4 rounded-lg text-center">
                <p className="text-slate-300">Total OPEX Annuel Estimé :</p>
                <p className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-orange-400 tracking-tight">
                    {formatCurrency(TOTAL_OPEX)}
                </p>
            </div>
        </div>
    );
};

export default OperationalCosts;
