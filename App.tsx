
import React, { useState } from 'react';
import { GameState, Choice, Environment } from './types';
import { MOUNTAIN_SCENARIOS, ISLAND_SCENARIOS } from './constants';
import StatsBar from './components/StatsBar';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>({
    environment: null,
    floodLevel: 25,
    groundwaterLevel: 55,
    year: 1,
    history: [],
    currentScenarioIndex: 0,
    status: 'START',
    lastFeedback: '',
    lastInfo: '',
    lastOutcomeType: 'success'
  });

  const [showTip, setShowTip] = useState(false);
  const [showInstructions, setShowInstructions] = useState(false);

  const resetGame = () => {
    setGameState({
      environment: null,
      floodLevel: 25,
      groundwaterLevel: 55,
      year: 1,
      history: [],
      currentScenarioIndex: 0,
      status: 'START',
      lastFeedback: '',
      lastInfo: '',
      lastOutcomeType: 'success'
    });
    setShowTip(false);
    setShowInstructions(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goHome = () => {
    if (gameState.status === 'PLAYING' || gameState.status === 'FEEDBACK') {
      if (confirm("Weet je zeker dat je wilt stoppen? Je voortgang van dit termijn gaat verloren.")) {
        resetGame();
      }
    } else {
      resetGame();
    }
  };

  const selectEnvironment = (env: Environment) => {
    setGameState(prev => ({
      ...prev,
      environment: env,
      status: 'SELECT'
    }));
  };

  const startGame = () => {
    setGameState(prev => ({
      ...prev,
      floodLevel: 25,
      groundwaterLevel: 55,
      year: 1,
      history: [],
      currentScenarioIndex: 0,
      status: 'PLAYING',
      lastFeedback: '',
      lastInfo: '',
      lastOutcomeType: 'success'
    }));
    setShowTip(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activeScenarios = gameState.environment === 'MOUNTAINS' ? MOUNTAIN_SCENARIOS : ISLAND_SCENARIOS;
  const roleTitle = gameState.environment === 'MOUNTAINS' ? 'Burgemeester' : 'President';

  const handleChoice = (choice: Choice) => {
    const scenario = activeScenarios[gameState.currentScenarioIndex];
    const option = scenario.options[choice];
    
    const newFlood = Math.max(0, Math.min(100, gameState.floodLevel + option.floodImpact));
    const newGroundwater = Math.max(0, Math.min(100, gameState.groundwaterLevel + option.groundwaterImpact));
    
    let outcomeType: 'success' | 'warning' | 'error' = 'success';
    if (choice !== scenario.bestChoice) {
      if (Math.abs(option.floodImpact) > 20 || Math.abs(option.groundwaterImpact) > 30) outcomeType = 'error';
      else outcomeType = 'warning';
    }

    setGameState(prev => ({
      ...prev,
      floodLevel: newFlood,
      groundwaterLevel: newGroundwater,
      history: [...prev.history, choice],
      lastFeedback: option.feedback,
      lastInfo: option.info,
      lastOutcomeType: outcomeType,
      status: 'FEEDBACK'
    }));
    setShowTip(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const nextStep = () => {
    const isLastScenario = gameState.currentScenarioIndex === activeScenarios.length - 1;
    
    if (isLastScenario) {
      const survived = gameState.floodLevel < 90 && gameState.groundwaterLevel > 15;
      setGameState(prev => ({
        ...prev,
        status: survived ? 'VICTORY' : 'GAMEOVER',
        lastFeedback: survived 
          ? `Gefeliciteerd! Je hebt je ${gameState.environment === 'MOUNTAINS' ? 'dorp' : 'natie'} gered. Dankzij jouw visie is de gemeenschap nu klimaatbestendig.` 
          : `Helaas... de krachten van de natuur waren te sterk. Je ${gameState.environment === 'MOUNTAINS' ? 'vallei' : 'eiland'} is onbewoonbaar geworden.`
      }));
    } else {
      setGameState(prev => ({
        ...prev,
        currentScenarioIndex: prev.currentScenarioIndex + 1,
        year: prev.year + 1,
        status: 'PLAYING'
      }));
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderMayorAvatar = () => {
    let gesture = "👍";
    let bgColor = "bg-sky-800/60";
    let textColor = "text-sky-300";
    let border = "border-sky-400/30";

    if (gameState.lastOutcomeType === 'warning') {
      gesture = "🤙";
      bgColor = "bg-amber-900/60";
      textColor = "text-amber-300";
      border = "border-amber-400/30";
    } else if (gameState.lastOutcomeType === 'error') {
      gesture = "👎";
      bgColor = "bg-rose-900/60";
      textColor = "text-rose-300";
      border = "border-rose-400/30";
    }

    return (
      <div className="flex flex-col items-center shrink-0 animate-in slide-in-from-left duration-500">
        <div className={`relative ${bgColor} w-28 h-28 rounded-3xl flex items-center justify-center border-2 border-sky-400/20 shadow-2xl overflow-visible transition-colors duration-500`}>
          <span className="text-6xl drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]">{gameState.environment === 'MOUNTAINS' ? '👨‍💼' : '👑'}</span>
          <div className="absolute -right-3 -bottom-3 bg-sky-400 w-14 h-14 rounded-2xl flex items-center justify-center shadow-xl border-2 border-sky-950 text-3xl animate-bounce">
            {gesture}
          </div>
        </div>
        <div className={`mt-4 px-4 py-1.5 rounded-full ${bgColor} ${textColor} text-[9px] font-black uppercase tracking-[0.3em] shadow-md border ${border}`}>
          {roleTitle}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-sky-950 text-sky-50 flex flex-col items-center py-8 px-4 font-sans selection:bg-sky-500/30 relative overflow-hidden transition-colors duration-1000">
      
      {/* Animated Hydro Background */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-0 w-full h-full opacity-60 bg-[radial-gradient(circle_at_50%_0%,#0c4a6e_0%,#082f49_100%)]"></div>
        <svg className="absolute bottom-0 left-0 w-full h-64 text-sky-900/40 animate-pulse" viewBox="0 0 1440 320" preserveAspectRatio="none">
          <path fill="currentColor" d="M0,160L48,176C96,192,192,224,288,213.3C384,203,480,149,576,144C672,139,768,181,864,202.7C960,224,1056,224,1152,197.3C1248,171,1344,117,1392,90.7L1440,64L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
        </svg>
      </div>

      {/* Persistent Navigation */}
      <nav className="fixed top-6 left-6 right-6 flex justify-between z-50 pointer-events-none">
        <button 
          onClick={goHome}
          className="pointer-events-auto bg-sky-900/80 hover:bg-sky-800 backdrop-blur-xl text-white p-3.5 rounded-2xl border border-sky-400/20 shadow-2xl transition-all flex items-center gap-3 group active:scale-95"
        >
          <div className="bg-sky-500/20 p-1.5 rounded-lg group-hover:bg-sky-500 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
          </div>
          <span className="font-black text-[10px] uppercase tracking-[0.2em] text-sky-200">Startscherm</span>
        </button>

        <button 
          onClick={() => setShowInstructions(true)}
          className="pointer-events-auto bg-sky-400 hover:bg-sky-300 text-sky-950 p-3.5 rounded-2xl border border-white/20 shadow-2xl transition-all flex items-center gap-3 group active:scale-95"
        >
          <span className="font-black text-[10px] uppercase tracking-[0.2em]">Instructies</span>
          <div className="bg-sky-950/20 p-1.5 rounded-lg text-sky-950">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
        </button>
      </nav>

      <header className="max-w-4xl w-full mb-12 text-center z-10 relative mt-24">
        <h1 className="text-5xl sm:text-7xl font-black text-white mb-4 tracking-tighter uppercase drop-shadow-[0_5px_15px_rgba(0,0,0,0.5)]">De Watermanager</h1>
        <div className="inline-flex items-center gap-3 bg-sky-500/10 px-6 py-2 rounded-full border border-sky-400/30">
          <span className="w-2.5 h-2.5 rounded-full bg-sky-400 shadow-[0_0_8px_#38bdf8]"></span>
          <p className="text-sky-300 font-black uppercase tracking-[0.3em] text-[10px]">Strategie & Hydrosfeer • 10 Jaar</p>
        </div>
      </header>

      <main className="max-w-6xl w-full z-10 flex-grow relative pb-20">
        {gameState.status === 'START' && (
          <div className="bg-sky-900/60 backdrop-blur-2xl rounded-[3.5rem] shadow-2xl p-10 md:p-20 text-center border border-sky-400/10 animate-in fade-in zoom-in duration-700">
            <h2 className="text-4xl sm:text-6xl font-black mb-8 text-white uppercase tracking-tighter leading-none">Kies je territorium</h2>
            <p className="text-xl sm:text-2xl text-sky-200/80 mb-16 max-w-3xl mx-auto font-medium">
              Elke omgeving heeft unieke uitdagingen door het broeikaseffect. Waar ga jij regeren?
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <button 
                onClick={() => selectEnvironment('MOUNTAINS')}
                className="group relative bg-sky-950/80 p-12 rounded-[3rem] border-2 border-sky-400/20 hover:border-sky-400 hover:bg-sky-900 transition-all text-left shadow-2xl"
              >
                <div className="text-6xl mb-6 group-hover:scale-110 transition-transform">🏔️</div>
                <h3 className="text-3xl font-black text-white uppercase mb-4">Zwitserse Alpen</h3>
                <p className="text-sky-200/60 leading-relaxed italic">Smeltende gletsjers, modderstromen en droge bergweiden.</p>
              </button>

              <button 
                onClick={() => selectEnvironment('ISLAND')}
                className="group relative bg-sky-950/80 p-12 rounded-[3rem] border-2 border-sky-400/20 hover:border-sky-400 hover:bg-sky-900 transition-all text-left shadow-2xl"
              >
                <div className="text-6xl mb-6 group-hover:scale-110 transition-transform">🏝️</div>
                <h3 className="text-3xl font-black text-white uppercase mb-4">Tuvalu</h3>
                <p className="text-sky-200/60 leading-relaxed italic">Zeespiegelstijging, koraalbleking en zilt grondwater.</p>
              </button>
            </div>
          </div>
        )}

        {gameState.status === 'SELECT' && (
          <div className="bg-sky-900/60 backdrop-blur-2xl rounded-[3.5rem] p-10 md:p-20 text-center border border-sky-400/10 animate-in slide-in-from-bottom-10 duration-700">
            <h2 className="text-5xl font-black mb-8 text-white uppercase tracking-tighter">
              Je bent nu {gameState.environment === 'MOUNTAINS' ? 'Burgemeester van een Alpendorp' : 'President van Tuvalu'}
            </h2>
            <p className="text-2xl text-sky-200/80 mb-16 leading-relaxed max-w-4xl mx-auto font-medium">
              Het versterkt broeikaseffect ontregelt de lokale watercyclus. 
              Maak de juiste keuzes om de gemeenschap 10 jaar lang veilig en leefbaar te houden.
            </p>
            <button 
              onClick={startGame}
              className="bg-sky-400 hover:bg-sky-300 text-sky-950 font-black py-8 px-24 rounded-3xl transition-all transform hover:scale-105 active:scale-95 shadow-2xl text-3xl uppercase tracking-tighter"
            >
              Start mijn Termijn
            </button>
          </div>
        )}

        {/* Updated Instructions Modal */}
        {showInstructions && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-sky-950/80 backdrop-blur-xl animate-in fade-in duration-500 pointer-events-auto" onClick={() => setShowInstructions(false)}></div>
            <div className="bg-sky-900 rounded-[3rem] shadow-2xl w-full max-w-2xl max-h-[85vh] overflow-y-auto z-10 animate-in zoom-in duration-500 border border-sky-400/20">
              <div className="p-12 sm:p-16">
                <h2 className="text-4xl font-black text-white uppercase mb-10">Missie Briefing</h2>
                <div className="space-y-8 text-sky-100/80 text-lg leading-relaxed">
                  <div className="bg-sky-950/50 p-8 rounded-3xl border border-sky-800">
                    <h3 className="text-sky-400 font-black uppercase text-xs tracking-widest mb-6">Jouw Verantwoordelijkheid</h3>
                    <ul className="space-y-6">
                      <li className="flex gap-4">
                        <span className="text-sky-500 text-xl">⚠️</span>
                        <div>
                          <strong>Overstromingsgevaar:</strong> Houd dit onder de <span className="text-rose-400">90%</span>. Verkeerde keuzes kunnen de meter met wel <span className="font-black">65%</span> per jaar doen stijgen!
                        </div>
                      </li>
                      <li className="flex gap-4">
                        <span className="text-sky-500 text-xl">💧</span>
                        <div>
                          <strong>Water-Spons:</strong> Behoud minimaal <span className="text-sky-400">15%</span> reserves. Zonder grond- of zoetwater is de gemeenschap ten dode opgeschreven.
                        </div>
                      </li>
                      <li className="flex gap-4">
                        <span className="text-sky-500 text-xl">🌍</span>
                        <div>
                          <strong>Wetenschap:</strong> Leer hoe het broeikaseffect de <strong>hydrosfeer</strong> beïnvloedt. Alleen door de kern te begrijpen, kun je de juiste besluiten nemen.
                        </div>
                      </li>
                    </ul>
                  </div>
                  <p className="italic text-sm text-center">Let op: Als President of Burgemeester hebben jouw besluiten direct effect op het leven van duizenden mensen. Kies wijs.</p>
                  <button onClick={() => setShowInstructions(false)} className="w-full bg-sky-500 text-sky-950 font-black py-6 rounded-2xl uppercase hover:bg-sky-400 transition-all shadow-xl active:scale-95">Ik aanvaard de missie</button>
                </div>
              </div>
            </div>
          </div>
        )}

        {(gameState.status === 'PLAYING' || gameState.status === 'FEEDBACK') && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4 space-y-8">
              <div className="bg-sky-900/60 backdrop-blur-2xl p-8 rounded-[2.5rem] border border-sky-400/10 shadow-2xl lg:sticky lg:top-32">
                <div className="mb-8 pb-8 border-b border-sky-800">
                  <p className="text-[10px] font-black text-sky-500 uppercase tracking-[0.4em] mb-4">Voortgang Termijn</p>
                  <div className="flex items-baseline gap-3 mb-6">
                    <p className="text-7xl font-black text-white tracking-tighter leading-none">{gameState.year}</p>
                    <p className="text-sky-400/50 font-bold uppercase text-xs tracking-widest">/ 10</p>
                  </div>
                  <div className="w-full bg-sky-950 h-2.5 rounded-full overflow-hidden border border-sky-800">
                    <div className="h-full bg-sky-500 transition-all duration-1000 shadow-[0_0_15px_rgba(14,165,233,0.4)]" style={{width: `${(gameState.year / 10) * 100}%`}}></div>
                  </div>
                </div>
                <div className="space-y-2">
                  <StatsBar label="Overstromingsgevaar" value={gameState.floodLevel} color="bg-gradient-to-r from-sky-400 to-rose-500" />
                  <StatsBar label={gameState.environment === 'MOUNTAINS' ? "Grondwater-Spons" : "Zoetwater-Lens"} value={gameState.groundwaterLevel} color="bg-gradient-to-r from-rose-500 to-sky-400" reverse />
                </div>
                {gameState.status === 'PLAYING' && (
                  <button onClick={() => setShowTip(!showTip)} className={`mt-8 w-full flex items-center justify-between p-5 rounded-2xl transition-all ${showTip ? 'bg-sky-500 text-sky-950' : 'bg-sky-950 text-sky-400 border border-sky-800 hover:bg-sky-900'}`}>
                    <span className="font-black text-[10px] uppercase tracking-widest">Klimaat-advies</span>
                    <svg xmlns="http://www.w3.org/2000/svg" className={`h-5 w-5 transition-transform duration-500 ${showTip ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                )}
                {showTip && gameState.status === 'PLAYING' && (
                  <div className="mt-4 p-6 bg-sky-900/90 rounded-3xl text-sm leading-relaxed text-sky-100 italic border border-sky-400/20 animate-in slide-in-from-top-4 duration-500 shadow-xl">
                    "{activeScenarios[gameState.currentScenarioIndex].tip}"
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-8">
              {gameState.status === 'PLAYING' && (
                <div className="bg-sky-900/60 backdrop-blur-2xl rounded-[3.5rem] shadow-2xl border border-sky-400/10 overflow-hidden animate-in fade-in slide-in-from-right-12 duration-700 flex flex-col min-h-[700px]">
                  <div className="p-10 sm:p-14 border-b border-sky-800 flex justify-between items-center bg-sky-900/20">
                    <h2 className="text-4xl font-black text-white uppercase tracking-tight">{activeScenarios[gameState.currentScenarioIndex].title}</h2>
                    <div className="text-4xl">{gameState.environment === 'MOUNTAINS' ? '🏔️' : '🏝️'}</div>
                  </div>
                  <div className="p-10 sm:p-14 flex-grow">
                    <div className="bg-sky-950/80 p-8 rounded-[2.5rem] mb-12 border-l-[12px] border-sky-500 text-sky-100 text-xl font-medium leading-relaxed shadow-inner">
                      {activeScenarios[gameState.currentScenarioIndex].context}
                    </div>
                    <p className="text-4xl font-black text-white mb-14 leading-tight tracking-tighter drop-shadow-md">
                      {activeScenarios[gameState.currentScenarioIndex].situation}
                    </p>
                    <div className="grid grid-cols-1 gap-5">
                      {(['A', 'B', 'C', 'D'] as Choice[]).map((key) => (
                        <button key={key} onClick={() => handleChoice(key)} className="group flex items-center text-left p-8 rounded-[2rem] border-2 border-sky-800 bg-sky-900/60 hover:bg-sky-500 hover:border-sky-300 transition-all duration-300 active:scale-[0.98] shadow-lg">
                          <div className="bg-sky-950 border border-sky-700 group-hover:bg-sky-950 group-hover:text-sky-400 w-16 h-16 rounded-2xl flex items-center justify-center font-black text-3xl mr-10 shrink-0 transition-all shadow-inner">{key}</div>
                          <span className="text-sky-200 group-hover:text-sky-950 font-bold text-xl leading-snug">{activeScenarios[gameState.currentScenarioIndex].options[key].text}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {gameState.status === 'FEEDBACK' && (
                <div className="bg-sky-900/60 backdrop-blur-2xl rounded-[3.5rem] shadow-2xl border border-sky-400/10 p-10 md:p-20 animate-in zoom-in-95 duration-700">
                  <div className="flex flex-wrap items-center justify-between gap-6 mb-16">
                    <div className={`px-10 py-3 rounded-full text-[11px] font-black uppercase tracking-[0.3em] shadow-[0_0_20px_rgba(0,0,0,0.3)] border-2 ${
                      gameState.lastOutcomeType === 'success' ? 'bg-emerald-500 border-emerald-400 text-sky-950' : 
                      gameState.lastOutcomeType === 'warning' ? 'bg-amber-500 border-amber-400 text-sky-950' : 'bg-rose-500 border-rose-400 text-white'
                    }`}>
                      {gameState.lastOutcomeType === 'success' ? 'Uitstekend Beleid' : gameState.lastOutcomeType === 'warning' ? 'Risicovol Besluit' : 'Kritiek Gevaar'}
                    </div>
                  </div>
                  <div className="flex flex-col md:flex-row gap-12 items-center md:items-start mb-16 border-b border-sky-800/50 pb-16">
                     {renderMayorAvatar()}
                     <div className="flex-grow text-center md:text-left">
                        <p className="text-4xl sm:text-5xl font-black text-white leading-tight tracking-tighter mb-6 drop-shadow-lg">{gameState.lastFeedback}</p>
                        <div className="inline-flex items-center gap-4 text-sky-400 font-bold text-sm uppercase tracking-[0.3em] italic">
                          <span className="w-12 h-[3px] bg-sky-500/30 rounded-full"></span>
                          Beleidsevaluatie
                        </div>
                     </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
                    <div className="bg-sky-950/90 p-10 rounded-[3rem] border border-sky-400/10 relative overflow-hidden group shadow-2xl">
                      <h4 className="text-sky-400 font-black mb-6 flex items-center uppercase text-[10px] tracking-[0.4em]"><span className="mr-4 text-2xl">🌡️</span> Wetenschap</h4>
                      <p className="text-sky-100 text-lg leading-relaxed font-medium">{activeScenarios[gameState.currentScenarioIndex].greenhouseContext}</p>
                    </div>
                    <div className="bg-sky-500/10 p-10 rounded-[3rem] border border-sky-500/20 shadow-lg">
                      <h4 className="text-sky-300 font-black mb-6 flex items-center uppercase text-[10px] tracking-[0.4em]"><span className="mr-4 text-2xl">💡</span> Advies</h4>
                      <p className="text-sky-200/80 text-lg leading-relaxed font-medium">{activeScenarios[gameState.currentScenarioIndex].options[activeScenarios[gameState.currentScenarioIndex].bestChoice].info}</p>
                    </div>
                  </div>
                  <button onClick={nextStep} className="w-full group bg-sky-500 hover:bg-sky-400 text-sky-950 font-black py-8 rounded-[2.5rem] transition-all transform hover:scale-[1.02] active:scale-95 shadow-[0_20px_60px_-10px_rgba(14,165,233,0.3)] text-2xl uppercase tracking-tighter flex items-center justify-center gap-8">
                    {gameState.currentScenarioIndex === activeScenarios.length - 1 ? "Bekijk Eindverslag" : `Naar Jaar ${gameState.year + 1}`}
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 group-hover:translate-x-4 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {(gameState.status === 'GAMEOVER' || gameState.status === 'VICTORY') && (
          <div className={`rounded-[5rem] shadow-[0_50px_150px_-30px_rgba(0,0,0,0.8)] p-12 md:p-24 text-center border-t-[40px] animate-in slide-in-from-bottom-24 duration-1000 bg-sky-900/60 backdrop-blur-3xl ${gameState.status === 'VICTORY' ? 'border-emerald-500' : 'border-rose-500'}`}>
            <div className="text-[160px] relative leading-none animate-bounce duration-[3000ms] mb-16">
              {gameState.status === 'VICTORY' ? '🏔️🏅' : '🌊🆘'}
            </div>
            <h2 className={`text-7xl sm:text-9xl font-black mb-10 uppercase tracking-tighter drop-shadow-2xl ${gameState.status === 'VICTORY' ? 'text-emerald-400' : 'text-rose-400'}`}>
              {gameState.status === 'VICTORY' ? 'Termijn Volbracht' : 'Bestuur Gefaald'}
            </h2>
            <p className="text-2xl sm:text-3xl text-sky-100 mb-20 leading-relaxed max-w-4xl mx-auto font-bold italic opacity-90">{gameState.lastFeedback}</p>
            <div className="grid grid-cols-2 gap-10 mb-20 max-w-3xl mx-auto">
               <div className="bg-sky-950/80 p-12 rounded-[3.5rem] border border-sky-400/10 shadow-inner">
                  <p className="text-sky-500 text-[11px] font-black uppercase tracking-[0.4em] mb-6">Overstromingskans</p>
                  <p className={`text-7xl font-black ${gameState.floodLevel > 75 ? 'text-rose-400' : 'text-white'}`}>{gameState.floodLevel}%</p>
               </div>
               <div className="bg-sky-950/80 p-12 rounded-[3.5rem] border border-sky-400/10 shadow-inner">
                  <p className="text-sky-500 text-[11px] font-black uppercase tracking-[0.4em] mb-6">{gameState.environment === 'MOUNTAINS' ? 'Grondwater' : 'Zoetwater'}</p>
                  <p className={`text-7xl font-black ${gameState.groundwaterLevel < 25 ? 'text-rose-400' : 'text-white'}`}>{gameState.groundwaterLevel}%</p>
               </div>
            </div>
            <button onClick={resetGame} className={`font-black py-9 px-32 rounded-[3rem] transition-all transform hover:scale-105 active:scale-95 shadow-2xl text-4xl uppercase tracking-tighter text-sky-950 ${gameState.status === 'VICTORY' ? 'bg-emerald-400 hover:bg-emerald-300' : 'bg-rose-500 hover:bg-rose-400 text-white'}`}>Nieuw Termijn Beginnen</button>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;
