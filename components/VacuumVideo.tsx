import React from 'react';
import { CoverCard } from './CoverCard';

interface VacuumVideoProps {
    onBack: () => void;
}

export const VacuumVideo: React.FC<VacuumVideoProps> = ({ onBack }) => {
    return (
        <div className="bg-white min-h-screen pb-24 font-sans text-gray-700">

            {/* Navbar Fixed */}
            <div className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100 shadow-sm px-4 py-3 flex items-center justify-between">
                <button
                    onClick={onBack}
                    className="flex items-center text-gray-600 hover:text-blue-600 font-medium transition-colors"
                >
                    <svg className="w-5 h-5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                    Voltar
                </button>
                <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Videoaula</span>
            </div>

            <div className="max-w-2xl mx-auto px-5 pt-8">

                {/* --- CAPA --- */}
                <section className="text-center mb-8 animate-fade-in-up">
                    <div className="mx-auto max-w-[280px] shadow-2xl rounded-2xl overflow-hidden mb-8 transform rotate-1 hover:rotate-0 transition-transform duration-500">
                        <CoverCard
                            type="vacuum"
                            title="MÉTODO SOFÁ LIMPO"
                            subtitle=""
                            isLocked={false}
                            className="aspect-[3/4]"
                        />
                    </div>
                    <h1 className="text-2xl sm:text-3xl font-extrabold text-blue-900 leading-tight mb-2">
                        AULA PRÁTICA EM VÍDEO
                    </h1>
                    <div className="h-1 w-20 bg-blue-500 mx-auto rounded-full mb-4"></div>
                    <p className="text-lg text-gray-500 font-medium">
                        Veja na prática como aplicar o método passo a passo
                    </p>
                </section>

                {/* --- PLAYER DE VÍDEO --- */}
                <section className="mb-12">
                    <div className="aspect-video bg-gray-900 rounded-2xl shadow-2xl overflow-hidden relative group border-4 border-white ring-1 ring-gray-200">
                        <iframe
                            width="100%"
                            height="100%"
                            src="https://www.youtube.com/embed/7Btz77wOvU4"
                            title="YouTube video player"
                            frameBorder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            allowFullScreen
                            className="absolute inset-0 w-full h-full"
                        ></iframe>
                    </div>
                </section>

                {/* --- RESUMO DA AULA --- */}
                <section className="mb-12">
                    <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                        <span className="text-blue-600 mr-2">📺</span> O que você vai ver nesta aula:
                    </h2>
                    <div className="bg-blue-50 rounded-2xl p-6 border border-blue-100">
                        <ul className="space-y-4">
                            {[
                                'Preparação correta dos borrifadores',
                                'Como dividir o sofá em quadrantes na prática',
                                'A quantidade exata de umidade (teste do toque)',
                                'Como esfregar sem danificar o tecido',
                                'O movimento correto do aspirador para extração'
                            ].map((item, i) => (
                                <li key={i} className="flex items-start">
                                    <div className="w-5 h-5 rounded-full bg-blue-200 text-blue-700 flex items-center justify-center mr-3 flex-shrink-0 text-xs font-bold mt-0.5">
                                        {i + 1}
                                    </div>
                                    <span className="text-gray-700 font-medium">{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>

                {/* --- DÚVIDAS --- */}
                <section className="text-center mb-8">
                    <p className="text-gray-500 text-sm mb-4">
                        Ficou com alguma dúvida durante o vídeo?
                    </p>
                    <button
                        onClick={onBack}
                        className="text-blue-600 font-bold hover:underline"
                    >
                        Consulte o material escrito
                    </button>
                </section>

            </div>
        </div>
    );
};
