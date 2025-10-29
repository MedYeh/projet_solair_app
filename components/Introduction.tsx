
import React from 'react';

const Introduction: React.FC = () => {
    return (
        <div className="text-center mb-12 md:mb-16 pt-8">
            <h2 className="text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-sky-400 mb-4">
                Votre Tableau de Bord Financier Solaire
            </h2>
            <p className="max-w-3xl mx-auto text-slate-300 text-lg">
                Cet outil vous guide dans la création d'une <span className="font-semibold text-yellow-300">estimation financière complète</span> pour votre projet de centrale photovoltaïque.
                Ajustez l'investissement initial (CAPEX), explorez le financement et analysez les coûts opérationnels (OPEX) pour obtenir une vue d'ensemble.
            </p>
        </div>
    );
};

export default Introduction;
