/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Rocket, 
  BookOpen, 
  CheckCircle2, 
  ChevronRight, 
  Code2, 
  Layout, 
  Database, 
  Network, 
  ShieldCheck, 
  Trophy,
  Activity,
  Github,
  Terminal,
  Settings,
  Bug,
  Lightbulb,
  ExternalLink,
  ChevronDown,
  Info
} from 'lucide-react';
import { roadmapData } from './data';
import { DayTask, Month, Week } from './types';

export default function App() {
  const [activeMonth, setActiveMonth] = useState(0);
  const [selectedTask, setSelectedTask] = useState<DayTask | null>(null);
  const [completedTasks, setCompletedTasks] = useState<Set<string>>(new Set());

  // Load progress from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('droidpath_progress');
    if (saved) {
      setCompletedTasks(new Set(JSON.parse(saved)));
    }
  }, []);

  const toggleTask = (taskId: string) => {
    const newSet = new Set(completedTasks);
    if (newSet.has(taskId)) {
      newSet.delete(taskId);
    } else {
      newSet.add(taskId);
    }
    setCompletedTasks(newSet);
    localStorage.setItem('droidpath_progress', JSON.stringify(Array.from(newSet)));
  };

  const totalTasks = useMemo(() => {
    return roadmapData.reduce((acc, m) => 
      acc + m.weeks.reduce((wAcc, w) => wAcc + w.days.length, 0), 0
    );
  }, []);

  const progressPercent = Math.round((completedTasks.size / totalTasks) * 100);

  const currentMonth = roadmapData[activeMonth];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-cyan-500/30">
      {/* Navigation Header */}
      <nav className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800 px-8 py-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-cyan-500 font-mono text-[10px] tracking-[0.3em] uppercase mb-1">Android Architect / v2.0</span>
            <div className="flex items-center gap-3">
              <div className="bg-cyan-500 p-2 rounded text-slate-950">
                <Rocket size={24} strokeWidth={3} />
              </div>
              <h1 className="text-4xl font-black tracking-tighter uppercase leading-none text-white">DROIDPATH</h1>
            </div>
          </div>
          
          <div className="hidden md:flex flex-col items-end gap-2">
            <div className="flex gap-2">
              <div className="bg-emerald-500/10 text-emerald-400 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border border-emerald-500/20">
                {progressPercent}% Mastery
              </div>
              <div className="bg-cyan-500/10 text-cyan-400 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border border-cyan-500/20">
                Month 0{activeMonth + 1}
              </div>
            </div>
            <div className="w-48 h-1 bg-slate-800 rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${progressPercent}%` }}
                className="h-full bg-cyan-500"
              />
            </div>
          </div>
        </div>
      </nav>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-8 py-12 flex flex-col lg:flex-row gap-12">
        {/* Left Strategy Column */}
        <aside className="lg:w-80 flex flex-col space-y-8 lg:sticky lg:top-32 lg:h-[calc(100vh-160px)]">
          <section className="space-y-4">
            <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest px-1">Progression Map</p>
            <div className="space-y-2">
              {roadmapData.map((month, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveMonth(idx)}
                  className={`w-full text-left p-4 rounded-xl transition-all duration-300 border ${
                    activeMonth === idx 
                      ? 'bg-cyan-500 border-cyan-400 text-slate-950 shadow-[0_0_20px_rgba(6,182,212,0.15)]' 
                      : 'bg-slate-900/50 border-slate-800 text-slate-500 hover:border-slate-600 hover:bg-slate-900 group'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className={`text-[10px] font-mono font-bold ${activeMonth === idx ? 'text-slate-900' : 'text-slate-700'}`}>
                      SPRINT_0{idx + 1}
                    </span>
                    {activeMonth === idx && <ChevronRight size={14} strokeWidth={3} />}
                  </div>
                  <span className={`text-sm font-black uppercase tracking-tight block ${activeMonth === idx ? 'text-slate-950' : 'group-hover:text-slate-300'}`}>
                    {month.title}
                  </span>
                </button>
              ))}
            </div>
          </section>

          <section className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mt-auto">
            <div className="flex items-center gap-2 text-cyan-400 mb-4">
              <Trophy size={16} />
              <h3 className="text-[10px] font-black uppercase tracking-[0.2em]">Active Project Alpha</h3>
            </div>
            <h4 className="text-xl font-black tracking-tight leading-none mb-3 text-white uppercase">{currentMonth.majorProject.title}</h4>
            <p className="text-xs text-slate-500 leading-relaxed mb-6">{currentMonth.majorProject.description}</p>
            <div className="space-y-2">
              {currentMonth.majorProject.features.slice(0, 3).map((f, i) => (
                <div key={i} className="flex items-center gap-3 text-[9px] text-slate-400 font-bold uppercase tracking-wider">
                  <div className="w-1.5 h-1.5 bg-cyan-500 rounded-full" />
                  {f}
                </div>
              ))}
            </div>
          </section>
        </aside>

        {/* Right Content Column */}
        <section className="flex-1 space-y-16">
          <header className="space-y-4">
            <div className="flex items-center gap-3">
              <h2 className="text-6xl md:text-8xl font-extrabold tracking-tighter text-white uppercase leading-[0.9]">
                Architect<br/>
                <span className="text-cyan-500">Manual</span>
              </h2>
            </div>
            <div className="flex flex-wrap gap-4 pt-4">
              <div className="bg-slate-900 border border-slate-800 px-4 py-2 rounded-lg flex flex-col">
                <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest mb-1">Stack Focus</span>
                <span className="text-xs font-black text-cyan-400 uppercase">{currentMonth.technologies[0]}</span>
              </div>
              <div className="bg-slate-900 border border-slate-800 px-4 py-2 rounded-lg flex flex-col">
                <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest mb-1">Target Role</span>
                <span className="text-xs font-black text-white uppercase italic">Junior Engineer</span>
              </div>
            </div>
          </header>

          <div className="space-y-16">
            {currentMonth.weeks.map((week, wIdx) => (
              <div key={wIdx} className="space-y-8">
                <div className="flex items-end justify-between border-b border-slate-800 pb-6">
                  <div className="flex items-center gap-6">
                    <div className="text-6xl font-black text-slate-800 tracking-tighter italic">
                      W{week.weekNumber}
                    </div>
                    <div>
                      <h3 className="text-2xl font-black text-white uppercase tracking-tight">{week.goal}</h3>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {week.concepts.map(c => (
                          <span key={c} className="text-[9px] font-mono text-slate-500 uppercase bg-slate-900 px-2 py-1 border border-slate-800 rounded">
                            {c}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid lg:grid-cols-2 gap-8">
                  {/* Daily Assignments */}
                  <div className="space-y-4">
                    <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest px-1">Mission Roster</p>
                    <div className="space-y-3">
                      {week.days.map((day) => (
                        <div 
                          key={day.id}
                          className={`group p-5 rounded-2xl border-2 transition-all duration-300 cursor-pointer ${
                            completedTasks.has(day.id) 
                              ? 'bg-slate-900/40 border-emerald-500/30' 
                              : 'bg-slate-900 border-slate-800 hover:border-cyan-500/50 hover:bg-slate-800/80 shadow-[0_0_40px_rgba(0,0,0,0.3)]'
                          }`}
                          onClick={() => setSelectedTask(day)}
                        >
                          <div className="flex items-start gap-5">
                            <button 
                              onClick={(e) => {
                                e.stopPropagation();
                                toggleTask(day.id);
                              }}
                              className={`mt-1 h-6 w-6 rounded border-2 flex items-center justify-center transition-all ${
                                completedTasks.has(day.id) 
                                  ? 'bg-emerald-500 border-emerald-500 text-slate-950' 
                                  : 'border-slate-700 text-transparent group-hover:border-cyan-500/50'
                              }`}
                            >
                              <CheckCircle2 size={14} strokeWidth={4} />
                            </button>
                            <div className="flex-1">
                              <div className="flex items-center justify-between mb-2">
                                <span className="text-[10px] font-mono text-cyan-500 bg-cyan-500/10 px-2 py-0.5 rounded uppercase font-bold tracking-tight">
                                  DAY_{day.id.slice(-2)}
                                </span>
                                <span className="text-[10px] text-slate-600 font-mono uppercase tracking-widest">
                                  ID: {day.id}
                                </span>
                              </div>
                              <h5 className={`font-black text-lg leading-tight uppercase tracking-tight ${completedTasks.has(day.id) ? 'text-slate-600' : 'text-white'}`}>
                                {day.title}
                              </h5>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Sidebar Strategy */}
                  <div className="space-y-6">
                    <div className="bg-slate-900 border-l-4 border-cyan-500 p-8 rounded-2xl space-y-8">
                       <div className="space-y-4">
                        <div className="flex items-center gap-2 text-cyan-500">
                          <ShieldCheck size={16} strokeWidth={3} />
                          <h5 className="text-xs font-black uppercase tracking-[0.2em]">Engineering Protocol</h5>
                        </div>
                        <p className="text-sm font-bold text-slate-400 leading-relaxed italic border-l border-slate-800 pl-4">
                           // CRITICAL: "{week.codeReviewCheckpoint}"
                        </p>
                      </div>

                      <div className="grid grid-cols-2 gap-8">
                        <div className="space-y-3">
                          <div className="flex items-center gap-2 text-indigo-400">
                            <Terminal size={14} strokeWidth={3} />
                            <h5 className="text-[9px] font-black uppercase tracking-widest">Refactor_Task</h5>
                          </div>
                          <p className="text-[11px] font-bold text-slate-500 uppercase tracking-tighter leading-tight bg-black/30 p-3 rounded-lg border border-white/5">{week.refactoringTask}</p>
                        </div>
                        <div className="space-y-3">
                          <div className="flex items-center gap-2 text-rose-400">
                            <Bug size={14} strokeWidth={3} />
                            <h5 className="text-[9px] font-black uppercase tracking-widest">Bug_Bounty</h5>
                          </div>
                          <p className="text-[11px] font-bold text-slate-500 uppercase tracking-tighter leading-tight bg-black/30 p-3 rounded-lg border border-white/5">{week.debuggingTask}</p>
                        </div>
                      </div>
                    </div>

                    <div className="bg-cyan-500 p-8 rounded-2xl text-slate-950 flex flex-col justify-between h-48 relative overflow-hidden group">
                       <Layout className="absolute -right-8 -bottom-8 opacity-20 rotate-12 group-hover:rotate-0 transition-transform duration-700" size={160} strokeWidth={1} />
                       <p className="text-[10px] font-black uppercase tracking-widest border-b border-slate-950/20 pb-2">Weekly Lab</p>
                       <div>
                         <p className="text-2xl font-black uppercase tracking-tighter leading-none mb-2">Build mini labs every weekend.</p>
                         <div className="flex gap-2">
                           {currentMonth.miniProjects.map((p, i) => (
                             <span key={i} className="text-[8px] font-bold uppercase tracking-widest bg-slate-950 text-white px-2 py-0.5 rounded">
                               {p}
                             </span>
                           ))}
                         </div>
                       </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Task Detail Modal */}
      <AnimatePresence>
        {selectedTask && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedTask(null)}
              className="fixed inset-0 bg-slate-950/80 backdrop-blur-xl z-[100]"
            />
            <motion.div 
              initial={{ scale: 0.95, opacity: 0, y: 40 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 40 }}
              className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl bg-slate-900 border border-slate-800 rounded-[3rem] shadow-2xl z-[101] overflow-hidden max-h-[90vh] flex flex-col"
            >
              <div className="p-8 md:p-14 overflow-y-auto custom-scrollbar">
                <div className="flex justify-between items-start mb-12">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 text-[10px] font-mono text-cyan-400 font-black uppercase tracking-[0.3em]">
                      <Layout size={14} strokeWidth={3} />
                      Mission Briefing // Protocol 001
                    </div>
                    <h3 className="text-4xl md:text-5xl font-black tracking-tighter uppercase leading-[0.95] text-white italic">{selectedTask.title}</h3>
                  </div>
                  <button 
                    onClick={() => setSelectedTask(null)}
                    className="p-3 bg-slate-800 hover:bg-slate-700 rounded-full transition-colors border border-slate-700"
                  >
                    <ChevronDown size={28} className="rotate-180" />
                  </button>
                </div>

                <div className="space-y-16">
                  <div className="grid md:grid-cols-2 gap-12">
                    <section className="space-y-4">
                      <div className="flex items-center gap-2 text-cyan-500">
                        <Terminal size={18} strokeWidth={3} />
                        <h4 className="font-black text-xs uppercase tracking-widest">Object Objective</h4>
                      </div>
                      <p className="text-lg font-bold text-slate-100 leading-tight uppercase tracking-tight">{selectedTask.whatToBuild}</p>
                    </section>

                    <section className="space-y-4">
                      <div className="flex items-center gap-2 text-emerald-500">
                        <Info size={18} strokeWidth={3} />
                        <h4 className="font-black text-xs uppercase tracking-widest">Industry Logic</h4>
                      </div>
                      <p className="text-sm font-medium text-slate-400 leading-relaxed italic border-l border-emerald-500/20 pl-4">{selectedTask.whyItMatters}</p>
                    </section>
                  </div>

                  <div className="grid md:grid-cols-2 gap-12">
                    <section className="space-y-6">
                      <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500">Standard Protocols</h4>
                      <ul className="space-y-3">
                        {selectedTask.bestPractices.map((bp, i) => (
                          <li key={i} className="flex gap-4 text-xs font-bold uppercase tracking-tight text-slate-300">
                            <span className="text-cyan-500 shrink-0 mt-1">/</span>
                            {bp}
                          </li>
                        ))}
                      </ul>
                    </section>
                    <section className="space-y-6">
                      <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-rose-500/50">Stability Threats</h4>
                      <ul className="space-y-3">
                        {selectedTask.commonMistakes.map((cm, i) => (
                          <li key={i} className="flex gap-4 text-xs font-bold uppercase tracking-tight text-slate-600">
                             <span className="text-rose-500 shrink-0 mt-1">X</span>
                            {cm}
                          </li>
                        ))}
                      </ul>
                    </section>
                  </div>

                  <section className="bg-black/50 rounded-3xl p-10 space-y-12">
                    <div className="grid md:grid-cols-2 gap-12">
                      <div className="space-y-4">
                         <div className="flex items-center gap-2 text-slate-500">
                          <Database size={16} />
                          <h4 className="text-[10px] font-black uppercase tracking-widest">System Structure</h4>
                        </div>
                        <pre className="text-[11px] font-mono text-cyan-400 leading-tight bg-slate-900 p-6 rounded-xl border border-slate-800">
                          {selectedTask.folderStructure}
                        </pre>
                      </div>
                      <div className="space-y-4">
                        <div className="flex items-center gap-2 text-slate-500">
                          <Github size={16} />
                          <h4 className="text-[10px] font-black uppercase tracking-widest">Git Manifest</h4>
                        </div>
                        <div className="text-[11px] font-mono text-emerald-400 bg-slate-900 p-6 rounded-xl border border-slate-800">
                          $ git commit -m "{selectedTask.gitCommitStrategy}"
                        </div>
                      </div>
                    </div>
                  </section>

                  <section className="pb-8">
                    <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500 mb-6">Internal Knowledge Base</h4>
                    <div className="flex flex-wrap gap-3">
                      {selectedTask.researchTopics.map(topic => (
                        <button key={topic} className="px-5 py-2.5 bg-slate-800 border border-slate-700/50 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-2 hover:bg-slate-700 transition-all text-slate-300">
                          <BookOpen size={14} className="text-cyan-400" />
                          {topic}
                        </button>
                      ))}
                    </div>
                  </section>
                </div>
              </div>
              
              <div className="p-12 border-t border-slate-800 flex items-center justify-between bg-slate-900">
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-500">Verify: <span className="text-white ml-2 italic">{selectedTask.expectedOutcome}</span></p>
                <button 
                  onClick={() => {
                    toggleTask(selectedTask.id);
                    setSelectedTask(null);
                  }}
                  className={`px-12 py-5 rounded-full font-black text-sm uppercase tracking-[0.2em] transition-all shadow-xl ${
                    completedTasks.has(selectedTask.id)
                      ? 'bg-slate-800 text-slate-500 border border-slate-700 underline decoration-indigo-500 decoration-2'
                      : 'bg-white text-slate-950 hover:bg-cyan-400 shadow-cyan-500/10 active:scale-95'
                  }`}
                >
                  {completedTasks.has(selectedTask.id) ? 'Status: Completed' : 'Deploy To Progress'}
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <footer className="max-w-7xl mx-auto px-8 py-24 mt-24 border-t border-slate-900">
        <div className="grid md:grid-cols-4 gap-16">
          <div className="col-span-2 space-y-6">
            <div className="flex items-center gap-3">
               <div className="bg-white p-2 rounded-lg text-slate-950">
                <Rocket size={24} strokeWidth={3} />
              </div>
              <h1 className="text-3xl font-black tracking-tighter uppercase text-white">DroidPath</h1>
            </div>
            <p className="text-sm font-bold text-slate-500 max-w-sm leading-relaxed uppercase tracking-tight">
               Build apps like they are systems. Master the stack that powers billions. The architect's journey is relentless.
            </p>
          </div>
          <div>
            <h5 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-600 mb-8 border-b border-slate-900 pb-3">Training Protocol</h5>
            <ul className="space-y-5 text-[10px] font-black uppercase tracking-widest text-slate-500">
              <li className="flex items-center gap-4 hover:text-cyan-500 transition-colors cursor-default">
                <div className="w-1.5 h-1.5 bg-cyan-500" />
                Continuous Refactor
              </li>
              <li className="flex items-center gap-4 hover:text-emerald-500 transition-colors cursor-default">
                <div className="w-1.5 h-1.5 bg-emerald-500" />
                Atomic Testing
              </li>
              <li className="flex items-center gap-4 hover:text-indigo-500 transition-colors cursor-default">
                <div className="w-1.5 h-1.5 bg-indigo-500" />
                Modular Growth
              </li>
            </ul>
          </div>
          <div>
             <h5 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-600 mb-8 border-b border-slate-900 pb-3">System Health</h5>
             <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 text-center space-y-4">
               <p className="text-[10px] font-black uppercase tracking-widest text-slate-500">Junior Integrity</p>
               <div className="text-5xl font-black text-white italic">{progressPercent}%</div>
               <div className="h-1.5 w-full bg-black/50 rounded-full overflow-hidden">
                 <div className="h-full bg-cyan-500" style={{ width: `${progressPercent}%` }} />
               </div>
             </div>
          </div>
        </div>
        <div className="mt-32 pt-12 border-t border-slate-900/50 flex items-center justify-between text-[10px] text-slate-700 font-mono tracking-[0.4em] uppercase">
          <span>DroidPath // Career Extraction Unit</span>
          <span>© 2026 ARCHITECT_CORE_SERVICES</span>
        </div>
      </footer>

      <style dangerouslySetInnerHTML={{ __html: `
        .custom-scrollbar::-webkit-scrollbar {
          width: 8px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #020617;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #1e293b;
          border-radius: 0px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #334155;
        }
      `}} />
    </div>
  );
}
