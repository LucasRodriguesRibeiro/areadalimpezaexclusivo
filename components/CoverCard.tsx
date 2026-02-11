import React from 'react';
import { LockIcon } from './Icons';

interface CoverCardProps {
    type: 'vacuum' | 'manual' | 'mixtures' | 'checklist';
    title: string;
    subtitle?: string;
    isLocked?: boolean;
    className?: string; // Allow passing classes for size adjustments
}

export const CoverCard: React.FC<CoverCardProps> = ({ type, title, subtitle, isLocked, className }) => {

    // Custom SVG Illustrations for each type
    const renderIllustration = () => {
        switch (type) {
            case 'vacuum':
                return (
                    <svg className="w-full h-full text-blue-100 opacity-90 drop-shadow-lg" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                        {/* Sofa Shape */}
                        <path d="M20 120 C20 100 40 100 40 80 L160 80 C160 100 180 100 180 120 V160 H20 V120 Z" fill="rgba(255,255,255,0.1)" />
                        {/* Vacuum Nozzle */}
                        <path d="M120 40 L140 140 H100 L120 40 Z" fill="url(#gradVacuum)" />
                        <rect x="90" y="140" width="60" height="15" rx="5" fill="white" />
                        <defs>
                            <linearGradient id="gradVacuum" x1="120" y1="40" x2="120" y2="140" gradientUnits="userSpaceOnUse">
                                <stop stopColor="white" stopOpacity="0.8" />
                                <stop offset="1" stopColor="white" stopOpacity="0.2" />
                            </linearGradient>
                        </defs>
                    </svg>
                );
            case 'manual':
                return (
                    <svg className="w-full h-full text-blue-100 opacity-90 drop-shadow-lg" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                        {/* Hand / Cloth Abstract */}
                        <circle cx="100" cy="100" r="50" fill="rgba(255,255,255,0.1)" />
                        <path d="M70 110 C70 90 90 80 110 90 C130 100 130 120 110 130 C90 140 70 130 70 110 Z" fill="white" opacity="0.8" />
                        <path d="M110 90 L140 60" stroke="white" strokeWidth="8" strokeLinecap="round" />
                        <path d="M120 100 L150 70" stroke="white" strokeWidth="8" strokeLinecap="round" />
                    </svg>
                );
            case 'mixtures':
                return (
                    <svg className="w-full h-full text-blue-100 opacity-90 drop-shadow-lg" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                        {/* Bottle */}
                        <rect x="80" y="80" width="40" height="60" rx="5" fill="white" opacity="0.8" />
                        <rect x="95" y="60" width="10" height="20" fill="white" opacity="0.8" />
                        <path d="M90 60 L80 50 L120 50 L110 60 H90 Z" fill="white" opacity="0.6" />
                        {/* Bowl/Lemon */}
                        <circle cx="140" cy="130" r="20" fill="rgba(255,255,255,0.4)" />
                    </svg>
                );
            case 'checklist':
                return (
                    <svg className="w-full h-full text-blue-100 opacity-90 drop-shadow-lg" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect x="60" y="40" width="80" height="120" rx="5" fill="white" opacity="0.9" />
                        <rect x="70" y="25" width="60" height="10" rx="2" fill="rgba(255,255,255,0.5)" />
                        {/* Lines */}
                        <rect x="75" y="60" width="50" height="5" rx="2" fill="#3B82F6" opacity="0.5" />
                        <rect x="75" y="80" width="50" height="5" rx="2" fill="#3B82F6" opacity="0.5" />
                        <rect x="75" y="100" width="50" height="5" rx="2" fill="#3B82F6" opacity="0.5" />
                        {/* Checks */}
                        <rect x="135" y="60" width="5" height="5" fill="#10B981" />
                        <rect x="135" y="80" width="5" height="5" fill="#10B981" />
                    </svg>
                );
            default:
                return null;
        }
    };

    return (
        <div
            className={`relative w-full aspect-[3/4] overflow-hidden rounded-xl shadow-inner ${className} ${isLocked ? 'grayscale-[0.2]' : ''}`}
            style={{
                background: 'linear-gradient(135deg, #2563EB 0%, #06B6D4 100%)', // Blue to Cyan gradient
            }}
        >
            {/* Background Pattern/Texture */}
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay"></div>

            {/* Shine Effect */}
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent pointer-events-none"></div>

            {/* Content Container */}
            <div className="absolute inset-0 flex flex-col items-center justify-between p-6 z-10">

                {/* Illustration Area - Centered and Large */}
                <div className="flex-grow w-full flex items-center justify-center relative p-2 sm:p-4">
                    <div className="w-16 h-16 sm:w-28 sm:h-28 transform transition-transform duration-500 hover:scale-105">
                        {renderIllustration()}
                    </div>
                </div>

                {/* Locked Overlay Effect */}
                {isLocked && (
                    <div className="absolute inset-0 bg-blue-900/60 backdrop-blur-[2px] z-20 flex flex-col items-center justify-center text-center p-2 sm:p-4 border-4 border-white/10 rounded-xl">
                        <div className="bg-white/10 p-2 sm:p-3 rounded-full mb-2 sm:mb-3 backdrop-blur-md shadow-lg border border-white/20">
                            <LockIcon className="w-5 h-5 sm:w-8 sm:h-8 text-white" />
                        </div>
                    </div>
                )}
            </div>

            {/* Text Overlay - Always visible but styled differently if locked */}
            <div className={`absolute bottom-0 left-0 right-0 p-3 sm:p-5 pt-8 sm:pt-16 bg-gradient-to-t from-blue-900/95 via-blue-900/70 to-transparent text-center z-10 transition-all duration-300 ${isLocked ? 'opacity-30 blur-[1px]' : 'opacity-100'}`}>
                <h3 className="text-xs sm:text-xl font-bold text-white mb-0.5 sm:mb-1 drop-shadow-md leading-tight">{title}</h3>
                {subtitle && <p className="text-[10px] sm:text-xs text-blue-100 font-light tracking-wide leading-tight hidden sm:block">{subtitle}</p>}
            </div>

            {/* Badge for Locked Items - Overlays everything if locked */}
            {isLocked && (
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full px-2 sm:px-4 z-30">
                    {/* This container positions the badge in the center or slightly below center */}
                    <div className="mt-8 sm:mt-16 bg-gradient-to-r from-red-500/90 to-pink-600/90 text-white py-1.5 px-2 sm:py-2 sm:px-3 rounded sm:rounded-lg shadow-xl backdrop-blur-sm border border-white/20 transform -rotate-2">
                        <p className="text-[8px] sm:text-[10px] uppercase font-bold tracking-widest text-center">Gravando Aulas</p>
                        <p className="text-[10px] sm:text-xs font-semibold text-center mt-0 sm:mt-0.5 leading-tight">Em 7 dias</p>
                    </div>
                </div>
            )}

            {/* Top Highlight line */}
            <div className="absolute top-0 inset-x-0 h-[1px] bg-white/30 z-20"></div>
        </div>
    );
};
