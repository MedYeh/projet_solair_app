
import React from 'react';

interface EstimatorStepProps {
    step: number;
    title: string;
    children: React.ReactNode;
}

const EstimatorStep: React.FC<EstimatorStepProps> = ({ step, title, children }) => {
    return (
        <section className="bg-slate-800/50 rounded-2xl shadow-lg border border-slate-700 p-6 md:p-8">
            <div className="flex items-center mb-6">
                <div className="flex items-center justify-center w-12 h-12 rounded-full bg-emerald-500 text-white font-bold text-xl mr-4 flex-shrink-0">
                    {step}
                </div>
                <h3 className="text-2xl font-bold text-white">{title}</h3>
            </div>
            {children}
        </section>
    );
};

export default EstimatorStep;
