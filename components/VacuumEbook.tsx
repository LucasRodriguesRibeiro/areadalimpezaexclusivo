import React from 'react';
import { CoverCard } from './CoverCard';

interface VacuumEbookProps {
    onBack: () => void;
}

export const VacuumEbook: React.FC<VacuumEbookProps> = ({ onBack }) => {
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
                <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Ebook Digital</span>
            </div>

            <div className="max-w-2xl mx-auto px-5 pt-8">

                {/* --- CAPA --- */}
                <section className="text-center mb-12 animate-fade-in-up">
                    <div className="mx-auto max-w-[280px] shadow-2xl rounded-2xl overflow-hidden mb-8 transform rotate-1 hover:rotate-0 transition-transform duration-500">
                        <CoverCard
                            type="vacuum"
                            title="MÉTODO SOFÁ LIMPO"
                            subtitle=""
                            isLocked={false}
                            className="aspect-[3/4]"
                        />
                    </div>
                    <h1 className="text-3xl sm:text-4xl font-extrabold text-blue-900 leading-tight mb-2">
                        MÉTODO SOFÁ LIMPO
                    </h1>
                    <div className="h-1 w-20 bg-blue-500 mx-auto rounded-full mb-4"></div>
                    <p className="text-lg text-gray-500 font-medium">
                        Guia Prático para Limpar Seu Sofá em Casa com Aspirador
                    </p>
                </section>

                {/* --- INTRODUÇÃO --- */}
                <section className="mb-12">
                    <div className="bg-red-50 rounded-2xl p-6 border border-red-100">
                        <h2 className="text-xl font-bold text-red-800 mb-4 flex items-center">
                            <span className="text-2xl mr-2">😩</span> O problema
                        </h2>
                        <p className="mb-4 font-medium text-gray-800">Se você está lendo este guia, provavelmente seu sofá está:</p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                            {['Manchado', 'Encardido', 'Com mau cheiro', 'Com aparência de velho', 'Cheio de poeira ou pelos'].map((item, i) => (
                                <div key={i} className="flex items-center bg-white p-2 rounded-lg shadow-sm border border-red-100">
                                    <svg className="w-5 h-5 text-red-500 mr-2 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                    <span className="text-gray-700 text-sm font-medium">{item}</span>
                                </div>
                            ))}
                        </div>
                        <p className="text-gray-600 text-sm leading-relaxed mb-4">
                            E a sua primeira ideia foi chamar uma empresa de limpeza, certo?
                            <br /><strong>O problema é que esse serviço costuma ser caro.</strong>
                        </p>
                        <div className="bg-green-100 p-4 rounded-xl border border-green-200">
                            <p className="text-green-800 font-bold text-center">
                                ✨ A boa notícia: Você não precisa disso!
                            </p>
                        </div>
                    </div>
                </section>

                {/* --- A PROMESSA --- */}
                <section className="mb-12 prose prose-blue prose-lg mx-auto">
                    <p className="leading-relaxed text-gray-600">
                        Neste ebook eu vou te ensinar exatamente o método que eu uso na minha própria casa para deixar qualquer sofá <strong className="text-blue-600">limpo, cheiroso e novo</strong> – usando apenas:
                    </p>
                    <div className="flex flex-wrap gap-2 my-4 justify-center">
                        {['Escova', 'Detergente', 'Álcool', '2 Borrifadores', 'Aspirador'].map((tag) => (
                            <span key={tag} className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-bold border border-blue-200">
                                {tag}
                            </span>
                        ))}
                    </div>
                    <p className="text-center italic text-gray-500 border-l-4 border-gray-300 pl-4 py-2 bg-gray-50 rounded-r-lg">
                        "Nada de máquinas profissionais. Nada de produtos caros. Apenas técnica."
                    </p>
                </section>

                {/* --- COMO FUNCIONA --- */}
                <section className="mb-12">
                    <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                        <span className="bg-blue-600 text-white w-8 h-8 rounded-lg flex items-center justify-center text-sm mr-3">?</span>
                        Como funciona
                    </h2>
                    <div className="bg-white shadow-lg rounded-2xl p-6 border border-gray-100">
                        <p className="mb-6 text-gray-600">O segredo do meu método está em três pilares:</p>
                        <div className="grid gap-4">
                            <div className="flex items-start">
                                <div className="bg-blue-100 p-2 rounded-lg mr-4 text-blue-600">
                                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" /></svg>
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900">1. Limpar por partes</h3>
                                    <p className="text-sm text-gray-500">Nunca tente fazer tudo de uma vez.</p>
                                </div>
                            </div>
                            <div className="flex items-start">
                                <div className="bg-blue-100 p-2 rounded-lg mr-4 text-blue-600">
                                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900">2. Controlar a umidade</h3>
                                    <p className="text-sm text-gray-500">O sofá não pode ficar encharcado.</p>
                                </div>
                            </div>
                            <div className="flex items-start">
                                <div className=" bg-blue-100 p-2 rounded-lg mr-4 text-blue-600">
                                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900">3. Aspirar no momento certo</h3>
                                    <p className="text-sm text-gray-500">O timing é essencial para remover a sujeira.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* --- CAPITULO 1 --- */}
                <section className="mb-12">
                    <h2 className="text-2xl font-bold text-gray-900 mb-6 border-b pb-2">
                        <span className="text-blue-600 mr-2">01.</span> Materiais Necessários
                    </h2>
                    <div className="bg-slate-800 text-white rounded-2xl p-6 shadow-xl relative overflow-hidden">
                        <div className="absolute top-0 right-0 -mt-4 -mr-4 bg-slate-700 w-24 h-24 rounded-full opacity-50"></div>
                        <p className="text-slate-300 text-sm mb-4 uppercase tracking-widest font-semibold">Checklist</p>
                        <ul className="space-y-4 relative z-10">
                            {['1 escova de cerdas macias', '1 detergente neutro', 'Álcool comum (70% ou 46%)', '2 borrifadores vazios', 'Água limpa', '1 aspirador de pó (qualquer modelo)'].map((item, i) => (
                                <li key={i} className="flex items-center">
                                    <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center mr-3 flex-shrink-0">
                                        <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                                    </div>
                                    <span className="font-medium">{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>

                {/* --- CAPITULO 2 --- */}
                <section className="mb-12">
                    <h2 className="text-2xl font-bold text-gray-900 mb-6 border-b pb-2">
                        <span className="text-blue-600 mr-2">02.</span> Preparação da Mistura
                    </h2>
                    <p className="mb-6 text-gray-600">Vamos preparar os dois borrifadores. Identifique-os para não confundir.</p>

                    <div className="grid md:grid-cols-2 gap-6">
                        {/* Borrifador 1 */}
                        <div className="border-2 border-dashed border-blue-200 rounded-2xl p-6 text-center hover:bg-blue-50 transition-colors">
                            <div className="text-4xl mb-3">💧</div>
                            <h3 className="font-bold text-blue-900 uppercase mb-2">Borrifador 1</h3>
                            <p className="text-sm text-blue-600 font-bold mb-4">ÁGUA PURA</p>
                            <ul className="text-left text-sm space-y-2 bg-white p-3 rounded-lg text-gray-600">
                                <li>• Apenas água limpa</li>
                                <li>• Sem mistura</li>
                                <li>• <strong>Função:</strong> Umedecer o tecido</li>
                            </ul>
                        </div>

                        {/* Borrifador 2 */}
                        <div className="border-2 border-blue-500 bg-blue-600 rounded-2xl p-6 text-center text-white shadow-lg transform hover:-translate-y-1 transition-transform">
                            <div className="text-4xl mb-3">✨</div>
                            <h3 className="font-bold text-white uppercase mb-2">Borrifador 2</h3>
                            <p className="text-sm text-blue-100 font-bold mb-4">MISTURA PODEROSA</p>
                            <div className="text-left text-sm space-y-2 bg-blue-700 p-3 rounded-lg border border-blue-500">
                                <p className="font-semibold text-blue-200 mb-1">Coloque dentro:</p>
                                <p>+ Água</p>
                                <p>+ Um pouco de detergente</p>
                                <p>+ Um pouco de álcool</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* --- CAPITULO 3 --- */}
                <section className="mb-12">
                    <h2 className="text-2xl font-bold text-gray-900 mb-6 border-b pb-2">
                        <span className="text-blue-600 mr-2">03.</span> O Grande Segredo
                    </h2>
                    <div className="bg-yellow-50 border-l-4 border-yellow-500 p-6 rounded-r-xl mb-6">
                        <h3 className="font-bold text-yellow-800 text-lg mb-2">🚫  ATENÇÃO: Não lave o sofá inteiro de uma vez!</h3>
                        <p className="text-yellow-700">Esse é o erro mais comum que estraga sofás ou deixa com cheiro de "cachorro molhado".</p>
                    </div>

                    <div className="space-y-4">
                        <p className="font-bold text-gray-800">O jeito certo é: 👉 Limpar por QUADRANTES</p>
                        <div className="bg-gray-100 h-40 rounded-xl relative flex items-center justify-center border-2 border-gray-300 border-dashed">
                            <div className="absolute inset-0 grid grid-cols-3 grid-rows-2">
                                <div className="border-r border-b border-gray-300 border-dashed flex items-center justify-center bg-blue-100 bg-opacity-50 text-blue-800 font-bold">1</div>
                                <div className="border-r border-b border-gray-300 border-dashed"></div>
                                <div className="border-b border-gray-300 border-dashed"></div>
                                <div className="border-r border-gray-300 border-dashed"></div>
                                <div className="border-r border-gray-300 border-dashed"></div>
                                <div></div>
                            </div>
                            <span className="z-10 bg-white px-3 py-1 rounded shadow text-xs font-bold text-gray-500">Exemplo Visual</span>
                        </div>
                        <p className="text-sm text-gray-600">Divida mentalmente seu sofá em quadrados e termine um antes de começar o outro.</p>
                    </div>
                </section>

                {/* --- CAPITULO 4 - PASSO A PASSO --- */}
                <section className="mb-12">
                    <h2 className="text-2xl font-bold text-gray-900 mb-8 border-b pb-2">
                        <span className="text-blue-600 mr-2">04.</span> Passo a Passo Completo
                    </h2>

                    <div className="relative border-l-2 border-blue-200 ml-3 space-y-10 pb-4">
                        {/* Passo 1 */}
                        <div className="relative pl-8">
                            <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-blue-500 ring-4 ring-blue-100"></div>
                            <h3 className="text-lg font-bold text-gray-900 mb-2">Passo 1: Dividir o Sofá</h3>
                            <p className="text-gray-600 text-sm">Escolha um lado e divida visualmente. Trabalhe um quadrado por vez.</p>
                        </div>

                        {/* Passo 2 */}
                        <div className="relative pl-8">
                            <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-blue-500 ring-4 ring-blue-100"></div>
                            <h3 className="text-lg font-bold text-gray-900 mb-2">Passo 2: Umedecer com Água Pura</h3>
                            <p className="text-gray-600 text-sm mb-2">Pegue o <strong>Borrifador 1</strong>.</p>
                            <div className="bg-blue-50 p-3 rounded-lg text-sm text-blue-800">
                                💡 <strong>Dica:</strong> Borrife levemente. Não encharque! O tecido deve ficar apenas úmido.
                            </div>
                        </div>

                        {/* Passo 3 */}
                        <div className="relative pl-8">
                            <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-blue-500 ring-4 ring-blue-100"></div>
                            <h3 className="text-lg font-bold text-gray-900 mb-2">Passo 3: Aplicar a Mistura</h3>
                            <p className="text-gray-600 text-sm">Use o <strong>Borrifador 2</strong> e aplique sobre a parte que você acabou de umedecer.</p>
                        </div>

                        {/* Passo 4 */}
                        <div className="relative pl-8">
                            <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-blue-500 ring-4 ring-blue-100"></div>
                            <h3 className="text-lg font-bold text-gray-900 mb-2">Passo 4: Esfregar</h3>
                            <p className="text-gray-600 text-sm">Com a escova macia, faça movimentos circulares suaves. Você verá a sujeira soltando.</p>
                        </div>

                        {/* Passo 5 */}
                        <div className="relative pl-8">
                            <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-purple-500 ring-4 ring-purple-100 animate-pulse"></div>
                            <h3 className="text-lg font-bold text-purple-900 mb-2">Passo 5: Aspirar (O Pulo do Gato)</h3>
                            <p className="text-gray-600 text-sm mb-3">Imediatamente após esfregar:</p>
                            <ul className="space-y-2 text-sm bg-purple-50 p-4 rounded-xl">
                                <li>✅ Sugue a sujeira solta</li>
                                <li>✅ Remova o excesso de umidade</li>
                                <li>✅ Puxe a poeira profunda</li>
                            </ul>
                        </div>

                        {/* Passo 6 */}
                        <div className="relative pl-8">
                            <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-blue-500 ring-4 ring-blue-100"></div>
                            <h3 className="text-lg font-bold text-gray-900 mb-2">Passo 6: Repetir</h3>
                            <p className="text-gray-600 text-sm">Repita o processo no próximo quadrado até completar o sofá.</p>
                        </div>
                    </div>
                </section>

                {/* --- CAPITULO 5 - DICAS --- */}
                <section className="mb-12">
                    <div className="grid grid-cols-2 gap-4">
                        {[
                            'Nunca encharque o sofá',
                            'Sempre limpe por partes',
                            'Use detergente neutro',
                            'Não use escovas duras',
                            'Aspire logo após esfregar',
                            'Faça com calma'
                        ].map((dica, i) => (
                            <div key={i} className="bg-gray-50 border border-gray-200 p-3 rounded-lg text-center text-xs font-bold text-gray-600 flex flex-col items-center justify-center h-24 shadow-sm">
                                <span className="text-xl mb-1">⭐</span>
                                {dica}
                            </div>
                        ))}
                    </div>
                </section>

                {/* --- MANUTENÇÃO --- */}
                <section className="mb-12 bg-blue-900 text-white rounded-2xl p-8 shadow-2xl text-center">
                    <h2 className="text-2xl font-bold mb-4">Manutenção Pós-Limpeza</h2>
                    <div className="space-y-4 text-blue-100">
                        <p>🌬️ Deixe o sofá secar em local ventilado</p>
                        <p>🚫 Evite sentar enquanto estiver úmido</p>
                        <p>📅 Aspire semanalmente</p>
                        <p>🔄 Repita essa limpeza a cada 30 dias</p>
                    </div>
                </section>

                {/* --- CONCLUSÃO --- */}
                <section className="text-center mb-12">
                    <h2 className="text-3xl font-extrabold text-gray-900 mb-4">Parabéns! 👏</h2>
                    <p className="text-gray-600 max-w-md mx-auto mb-8">
                        Agora você tem em mãos um método simples, barato e eficiente para economizar dinheiro e ter um sofá novo sempre.
                    </p>
                    <button
                        onClick={onBack}
                        className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white font-bold py-4 px-8 rounded-full shadow-lg transform active:scale-95 transition-all text-lg"
                    >
                        Concluir Leitura
                    </button>
                </section>

            </div>
        </div>
    );
};
