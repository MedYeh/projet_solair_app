
import React from 'react';
import { CostItem, FinancingSource } from './types';

// ==================================
// DONNÉES D'INVESTISSEMENT (CAPEX)
// ==================================
export const INITIAL_COST_ITEMS: CostItem[] = [
    { id: 'panels', name: 'Modules PV (3576 unités)', description: 'Basé sur le modèle LR5-54HIB-395M spécifié.', value: 5040000 },
    { id: 'inverters', name: 'Onduleurs (38 unités)', description: 'Basé sur le modèle SUN-30K-SG01HPP3-EU-BM3.', value: 1890000 },
    { id: 'structure', name: 'Système de Montage et Câblage DC', description: 'Structures de support pour les panneaux et câblage côté courant continu.', value: 1890000 },
    { id: 'civil', name: 'Génie Civil et Préparation du Site', description: 'Travaux de terrassement, fondations, clôtures et voirie.', value: 1260000 },
    { id: 'grid', name: 'Transformateurs et Raccordement au Réseau AC', description: 'Équipement pour l\'élévation de tension et la connexion au réseau.', value: 1260000 },
    { id: 'engineering', name: 'Ingénierie, Supervision et Frais de Projet', description: 'Conception, gestion de projet, permis et autres frais administratifs.', value: 1260000 },
];


// ==================================
// DONNÉES DE FINANCEMENT
// ==================================
export const INITIAL_FINANCING_SOURCES: FinancingSource[] = [
    { id: 'equity', name: 'Fonds Propres', percentage: 25, color: '#34d399' }, // emerald-400
    { id: 'debt', name: 'Dette Bancaire', percentage: 60, color: '#60a5fa' }, // blue-400
    { id: 'grants', name: 'Subventions Gouvernementales', percentage: 15, color: '#facc15' }, // yellow-400
];

// ==================================
// DONNÉES OPÉRATIONNELLES (OPEX) & PRODUCTION
// ==================================
export const ANNUAL_PRODUCTION_MWH = 2407;

const MAINTENANCE_COST_ITEMS = [
    { name: 'Nettoyage des panneaux solaires', cost: 9600 },
    { name: 'Inspection des câbles et connexions', cost: 3600 },
    { name: 'Remplacement de 1% des panneaux', cost: 41000 },
    { name: 'Remplacement périodique onduleurs', cost: 12000 },
    { name: 'Remplacement périodique batteries', cost: 15000 },
    { name: 'Formation des techniciens locaux', cost: 24000 },
    { name: 'Formation annuelle sécurité & diagnostic', cost: 6000 },
    { name: 'Suivi budgétaire et prévisions', cost: 137800 },
];

const SECURITY_COST_ITEMS = [
    { name: 'EPI (Équipement Protection Individuel)', cost: 4738.89 * 12 },
    { name: 'EPC (Équipement Protection Collectif)', cost: 700.00 * 12 },
    { name: 'Abonnement Nouvelles Technologies', cost: 1500.00 * 12 },
];


export const MAINTENANCE_COSTS = {
    items: MAINTENANCE_COST_ITEMS,
    total: MAINTENANCE_COST_ITEMS.reduce((sum, item) => sum + item.cost, 0),
};

export const SECURITY_COSTS = {
    items: SECURITY_COST_ITEMS,
    annual: SECURITY_COST_ITEMS.reduce((sum, item) => sum + item.cost, 0),
};

export const TOTAL_OPEX = MAINTENANCE_COSTS.total + SECURITY_COSTS.annual;


// ==================================
// ICÔNES
// ==================================
export const SunIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
    </svg>
);

export const ZapIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
);

export const WrenchIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
);

export const ShieldCheckIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    </svg>
);

export const PresentationChartBarIcon: React.FC<{ className?: string }> = ({ className }) => (
     <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 13v-1m4 1v-3m4 3V8M5 21h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v14a2 2 0 002 2z" />
    </svg>
);

export const TrendingUpIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
    </svg>
);
