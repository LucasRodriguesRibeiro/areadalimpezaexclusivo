import React, { useState } from 'react';
import { ModuleData } from './types';
import { ModuleCard } from './components/ModuleCard';
import { StarIcon } from './components/Icons';
import { VacuumMethodPage } from './components/VacuumMethodPage';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<'dashboard' | 'vacuum'>('dashboard');

  // Mock data representing the 4 modules as requested
  const modules: ModuleData[] = [
    {
      id: 1,
      title: 'Método com Aspirador',
      isLocked: false,
      statusText: 'ABERTO E DISPONÍVEL',
      description: 'Passo a passo completo para limpeza profunda',
      buttonText: 'Acessar agora',
      imageUrl: '', // Deprecated in favor of coverType
      accentColor: 'blue',
      coverType: 'vacuum'
    },
    {
      id: 2,
      title: 'Método Sem Aspirador',
      isLocked: true,
      statusText: 'Gravação das aulas – disponível em 7 dias',
      description: 'Limpeza manual eficiente',
      buttonText: 'Em breve',
      imageUrl: '',
      accentColor: 'indigo',
      coverType: 'manual'
    },
    {
      id: 3,
      title: 'Misturinhas Caseiras',
      isLocked: true,
      statusText: 'Gravação das aulas – disponível em 7 dias',
      description: 'Receitas práticas para cada tipo de mancha',
      buttonText: 'Em breve',
      imageUrl: '',
      accentColor: 'amber',
      coverType: 'mixtures'
    },
    {
      id: 4,
      title: 'Checklist da Limpeza',
      isLocked: true,
      statusText: 'Gravação das aulas – disponível em 7 dias',
      description: 'Guia rápido para não errar na limpeza',
      buttonText: 'Em breve',
      imageUrl: '',
      accentColor: 'emerald',
      coverType: 'checklist'
    },
  ];

  const handleModuleClick = (module: ModuleData) => {
    if (module.id === 1) {
      setCurrentView('vacuum');
    }
  };

  const handleBackToDashboard = () => {
    setCurrentView('dashboard');
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans selection:bg-blue-100 selection:text-blue-900 pb-20">

      {currentView === 'dashboard' ? (
        <>
          {/* Top Decoration Bar */}
          <div className="h-2 w-full bg-gradient-to-r from-blue-500 via-cyan-400 to-blue-600"></div>

          {/* Main Container */}
          <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-12">

            {/* Header Section */}
            <header className="mb-8 sm:mb-12 text-center max-w-3xl mx-auto">
              <div className="inline-flex items-center space-x-2 bg-white px-3 py-1 sm:px-4 sm:py-1.5 rounded-full shadow-sm border border-gray-100 mb-4 sm:mb-6">
                <StarIcon className="w-3 h-3 sm:w-4 sm:h-4 text-yellow-500" />
                <span className="text-[10px] sm:text-xs font-semibold tracking-wide text-gray-600 uppercase">Área Exclusiva de Alunos</span>
              </div>

              <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900 mb-3 sm:mb-4 tracking-tight">
                Área da Limpeza <span className="text-blue-600">–</span> Acesso aos Métodos
              </h1>

              <p className="text-sm sm:text-lg text-gray-500 leading-relaxed">
                Aqui estão todos os materiais do <strong className="text-gray-700">Método Sofá Limpo</strong>. <br className="hidden md:block" />
                Novos conteúdos serão liberados em breve.
              </p>
            </header>

            {/* Modules Grid - Mobile Optimized to 2 columns */}
            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 lg:gap-8">
              {modules.map((module) => (
                <ModuleCard
                  key={module.id}
                  module={module}
                  onClick={handleModuleClick}
                />
              ))}
            </div>

            {/* Footer Info / Support Hint */}
            <div className="mt-20 text-center border-t border-gray-200 pt-8">
              <p className="text-sm text-gray-400">
                Precisa de ajuda? Entre em contato com o suporte. <br />
                &copy; 2024 Método Sofá Limpo. Todos os direitos reservados.
              </p>
            </div>

          </main>
        </>
      ) : (
        <VacuumMethodPage onBack={handleBackToDashboard} />
      )}
    </div>
  );
};

export default App;
