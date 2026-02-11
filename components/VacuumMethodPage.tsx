import React, { useState } from 'react';
import { PlayCircleIcon } from './Icons';
import { VacuumEbook } from './VacuumEbook';
import { VacuumVideo } from './VacuumVideo';
import { CoverCard } from './CoverCard';

interface VacuumMethodPageProps {
    onBack: () => void;
}

export const VacuumMethodPage: React.FC<VacuumMethodPageProps> = ({ onBack }) => {
    const [view, setView] = useState<'menu' | 'ebook' | 'video'>('menu');

    if (view === 'ebook') {
        return <VacuumEbook onBack={() => setView('menu')} />;
    }

    if (view === 'video') {
        return <VacuumVideo onBack={() => setView('menu')} />;
    }

    return (
        <div className="min-h-screen bg-gray-50 font-sans selection:bg-blue-100 selection:text-blue-900 pb-20">

            {/* Top Decoration Bar */}
            <div className="h-2 w-full bg-gradient-to-r from-blue-500 via-cyan-400 to-blue-600"></div>

            {/* Main Container */}
            <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-12">

                {/* Back Button */}
                <button
                    onClick={onBack}
                    className="mb-8 flex items-center text-sm font-medium text-gray-500 hover:text-blue-600 transition-colors group"
                >
                    <svg className="w-5 h-5 mr-2 transform group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                    Voltar para o Início
                </button>

                {/* Header Section */}
                <header className="mb-12 text-center">
                    <div className="inline-flex items-center justify-center p-3 bg-blue-100 rounded-full mb-6">
                        <svg className="w-8 h-8 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                        </svg>
                    </div>

                    <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4 tracking-tight">
                        Método com Aspirador
                    </h1>

                    <p className="text-lg text-gray-500 max-w-2xl mx-auto">
                        Escolha como você quer aprender hoje. Você pode ler o passo a passo detalhado ou assistir à vídeo aula prática.
                    </p>
                </header>

                {/* Action Buttons Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">

                    {/* Written Content Button */}
                    <button
                        onClick={() => setView('ebook')}
                        className="relative group overflow-hidden rounded-2xl shadow-sm hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 bg-white border border-gray-100"
                    >
                        {/* Card Background and Cover */}
                        <div className="p-4 sm:p-6 pb-20">
                            {/* Mini Cover Preview */}
                            <div className="w-1/2 mx-auto mb-4 transform group-hover:scale-105 transition-transform duration-500 shadow-lg rounded-lg overflow-hidden">
                                <CoverCard type="vacuum" title="Ebook Digital" subtitle="Leitura" isLocked={false} className="pointer-events-none" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-1 group-hover:text-blue-600 transition-colors">Conteúdo Escrito</h3>
                            <p className="text-sm text-gray-500">Passo a passo em texto e imagens</p>
                        </div>

                        {/* Bottom Action Bar */}
                        <div className="absolute bottom-0 inset-x-0 h-14 bg-gray-50 border-t border-gray-100 flex items-center justify-center group-hover:bg-blue-600 transition-colors duration-300">
                            <div className="flex items-center text-gray-500 font-semibold group-hover:text-white transition-colors">
                                <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                                </svg>
                                Ler Agora
                            </div>
                        </div>
                    </button>

                    {/* Video Lesson Button */}
                    <button
                        onClick={() => setView('video')}
                        className="relative group overflow-hidden rounded-2xl shadow-sm hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 bg-white border border-gray-100"
                    >
                        {/* Card Background and Cover */}
                        <div className="p-4 sm:p-6 pb-20">
                            {/* Mini Cover Preview with Play Overlay */}
                            <div className="w-1/2 mx-auto mb-4 transform group-hover:scale-105 transition-transform duration-500 shadow-lg rounded-lg overflow-hidden relative">
                                <CoverCard type="vacuum" title="Vídeo Aula" subtitle="Prática" isLocked={false} className="pointer-events-none" />
                                <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/10 transition-colors">
                                    <div className="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center shadow-lg backdrop-blur-sm">
                                        <PlayCircleIcon className="w-6 h-6 text-blue-600 ml-1" />
                                    </div>
                                </div>
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-1 group-hover:text-blue-600 transition-colors">Assistir Vídeo Aula</h3>
                            <p className="text-sm text-gray-500">Aula prática em vídeo</p>
                        </div>

                        {/* Bottom Action Bar */}
                        <div className="absolute bottom-0 inset-x-0 h-14 bg-gray-50 border-t border-gray-100 flex items-center justify-center group-hover:bg-blue-600 transition-colors duration-300">
                            <div className="flex items-center text-gray-500 font-semibold group-hover:text-white transition-colors">
                                <PlayCircleIcon className="w-5 h-5 mr-2" />
                                Assistir Agora
                            </div>
                        </div>
                    </button>

                </div>

            </main>
        </div>
    );
};
