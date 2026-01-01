import { useState } from 'react';
import { BookOpen, Search, PenTool, Layout as LayoutIcon, ChevronRight } from 'lucide-react';
import { cn } from './lib/utils';

import Phase1 from './components/phase1/Phase1';
import Phase2 from './components/phase2/Phase2';
import Phase3 from './components/phase3/Phase3';

function App() {
  const [currentPhase, setCurrentPhase] = useState(1);

  const steps = [
    { id: 1, title: 'Observation', subtitle: 'Then & There', icon: Search },
    { id: 2, title: 'Interpretation', subtitle: 'The Bridge', icon: BookOpen },
    { id: 3, title: 'Application', subtitle: 'Here & Now', icon: PenTool },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 text-blue-600 font-bold text-xl">
            <LayoutIcon className="w-6 h-6" />
            <span>Sermon Builder</span>
          </div>
          <div className="flex items-center gap-4 text-sm text-slate-500">
            <span>New Sermon</span>
            <span className="bg-slate-100 px-2 py-1 rounded text-xs select-none">v0.1.0</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-6 py-8">

        {/* Progress Steps */}
        <div className="mb-12">
          <div className="flex justify-between relative">
            {/* Connecting Line */}
            <div className="absolute top-1/2 left-0 w-full h-1 bg-slate-200 -z-0 -translate-y-1/2 rounded-full" />

            {steps.map((step) => {
              const isActive = currentPhase === step.id;
              const isCompleted = currentPhase > step.id;

              return (
                <button
                  key={step.id}
                  onClick={() => setCurrentPhase(step.id)}
                  className={cn(
                    "relative z-10 flex flex-col items-center gap-3 bg-slate-50 px-4 py-2 rounded-xl transition-all duration-200",
                    isActive ? "scale-110" : "opacity-70 hover:opacity-100"
                  )}
                >
                  <div className={cn(
                    "w-12 h-12 rounded-full flex items-center justify-center border-4 transition-colors duration-300 shadow-sm",
                    isActive
                      ? "bg-blue-600 border-white text-white shadow-blue-200"
                      : isCompleted
                        ? "bg-slate-900 border-white text-white"
                        : "bg-white border-slate-200 text-slate-400"
                  )}>
                    <step.icon className="w-5 h-5" />
                  </div>
                  <div className="text-center">
                    <div className={cn(
                      "font-bold text-sm",
                      isActive ? "text-blue-600" : "text-slate-600"
                    )}>{step.title}</div>
                    <div className="text-xs text-slate-400 font-medium">{step.subtitle}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Workspace Area */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 min-h-[500px] p-6">
          <div className="mb-6 pb-6 border-b border-slate-100 flex items-center justify-between">
            <h2 className="text-2xl font-bold text-slate-800">
              {steps[currentPhase - 1].title}
            </h2>
            <div className="flex gap-2">
              <button
                className="px-4 py-2 hover:bg-slate-50 text-slate-600 text-sm font-medium rounded-lg transition-colors"
                disabled={currentPhase === 1}
                onClick={() => setCurrentPhase(p => Math.max(1, p - 1))}
              >
                Previous
              </button>
              <button
                className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-sm font-medium rounded-lg shadow-sm transition-all flex items-center gap-2"
                onClick={() => setCurrentPhase(p => Math.min(3, p + 1))}
              >
                {currentPhase === 3 ? 'Finish' : 'Next Step'}
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            {currentPhase === 1 && <Phase1 />}
            {currentPhase === 2 && <Phase2 />}
            {currentPhase === 3 && <Phase3 />}
          </div>
        </div>

      </main>
    </div>
  );
}

export default App;
