
import React from 'react';
import { SunIcon, ZapIcon } from '../constants';

const Header: React.FC = () => {
    return (
        <header className="bg-slate-900/50 backdrop-blur-sm sticky top-0 z-10 border-b border-slate-700/50">
            <div className="container mx-auto px-4 py-4">
                <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                        <div className="relative">
                            <SunIcon className="w-10 h-10 text-yellow-400" />
                            <ZapIcon className="w-5 h-5 text-blue-400 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                        </div>
                        <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-white">
                            Shams <span className="text-yellow-400">Power</span>
                        </h1>
                    </div>
                    <span className="text-sm font-medium text-slate-400 hidden md:block">Estimateur de Projet Solaire</span>
                </div>
            </div>
        </header>
    );
};

export default Header;
