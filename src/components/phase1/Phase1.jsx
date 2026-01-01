import { useState } from 'react';
import { Book, Highlighter, Split, List, Type } from 'lucide-react';
import { cn } from '../../lib/utils';

export default function Phase1() {
    const [mainText, setMainText] = useState('');
    const [activeTab, setActiveTab] = useState('structure'); // structure | keywords | background

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-full">
            {/* Left Column: Bible Text Input */}
            <div className="space-y-4 flex flex-col h-full">
                <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
                        <Book className="w-5 h-5 text-blue-600" />
                        Main Text
                    </h3>
                    <div className="flex gap-2">
                        <button className="text-xs font-medium text-slate-500 hover:text-blue-600 bg-slate-100 hover:bg-slate-200 px-3 py-1 rounded transition-colors">
                            + Add Version
                        </button>
                    </div>
                </div>

                <div className="flex-1 bg-slate-50 rounded-xl border border-slate-200 p-1 focus-within:ring-2 focus-within:ring-blue-100 transition-shadow">
                    <textarea
                        className="w-full h-full bg-transparent border-none focus:ring-0 resize-none p-4 text-slate-700 leading-loose text-lg"
                        placeholder="Paste your Bible text here (e.g., Psalm 23:1-6)..."
                        value={mainText}
                        onChange={(e) => setMainText(e.target.value)}
                    />
                </div>
                <p className="text-xs text-slate-400 text-right">
                    {mainText.length} characters
                </p>
            </div>

            {/* Right Column: Observation Tools */}
            <div className="flex flex-col h-full space-y-4">
                <div className="flex items-center gap-2 border-b border-slate-200 pb-2">
                    <button
                        onClick={() => setActiveTab('structure')}
                        className={cn(
                            "flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-all",
                            activeTab === 'structure'
                                ? "bg-blue-50 text-blue-700 shadow-sm"
                                : "text-slate-500 hover:bg-slate-50"
                        )}
                    >
                        <Split className="w-4 h-4" />
                        Structure
                    </button>
                    <button
                        onClick={() => setActiveTab('keywords')}
                        className={cn(
                            "flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-all",
                            activeTab === 'keywords'
                                ? "bg-amber-50 text-amber-700 shadow-sm"
                                : "text-slate-500 hover:bg-slate-50"
                        )}
                    >
                        <Highlighter className="w-4 h-4" />
                        Keywords
                    </button>
                    <button
                        onClick={() => setActiveTab('background')}
                        className={cn(
                            "flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-all",
                            activeTab === 'background'
                                ? "bg-emerald-50 text-emerald-700 shadow-sm"
                                : "text-slate-500 hover:bg-slate-50"
                        )}
                    >
                        <List className="w-4 h-4" />
                        Background
                    </button>
                </div>

                <div className="flex-1 overflow-auto">
                    {activeTab === 'structure' && (
                        <div className="space-y-3 animate-in fade-in duration-300">
                            <div className="bg-blue-50/50 p-4 rounded-lg border border-blue-100 text-sm text-blue-800 mb-4">
                                <strong>Observation Tip:</strong> Try to divide the text into logical paragraphs or stanzas. What is the flow of thought?
                            </div>
                            <textarea
                                className="w-full h-96 p-4 rounded-xl border border-slate-200 focus:border-blue-300 focus:ring-4 focus:ring-blue-50/50 transition-all resize-none text-sm leading-relaxed"
                                placeholder="Analyze the structure here...&#10;1. Verses 1-2: The Shepherd's Care&#10;2. Verses 3-4: The Valley Journey&#10;..."
                            />
                        </div>
                    )}

                    {activeTab === 'keywords' && (
                        <div className="space-y-3 animate-in fade-in duration-300">
                            <div className="bg-amber-50/50 p-4 rounded-lg border border-amber-100 text-sm text-amber-800 mb-4">
                                <strong>Observation Tip:</strong> Look for repeated words, contrasts (but, however), and strong verbs.
                            </div>
                            <div className="space-y-2">
                                {[1, 2, 3].map((i) => (
                                    <div key={i} className="flex gap-2">
                                        <input
                                            className="flex-1 px-3 py-2 rounded-lg border border-slate-200 text-sm focus:outline-none focus:border-amber-400"
                                            placeholder="Keyword (e.g., Shepherd)"
                                        />
                                        <input
                                            className="flex-[2] px-3 py-2 rounded-lg border border-slate-200 text-sm focus:outline-none focus:border-amber-400"
                                            placeholder="Significance / Meaning"
                                        />
                                    </div>
                                ))}
                                <button className="text-sm text-amber-600 font-medium hover:underline px-1">+ Add Keyword</button>
                            </div>
                        </div>
                    )}

                    {activeTab === 'background' && (
                        <div className="space-y-3 animate-in fade-in duration-300">
                            <div className="bg-emerald-50/50 p-4 rounded-lg border border-emerald-100 text-sm text-emerald-800 mb-4">
                                <strong>Observation Tip:</strong> Who, What, Where, When? Consider the historical and cultural context.
                            </div>
                            <div className="space-y-4">
                                <div className="space-y-1">
                                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Author & Audience</label>
                                    <input className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm" placeholder="Who wrote this and to whom?" />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Historical Setting</label>
                                    <textarea className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm h-24 resize-none" placeholder="What was happening at this time?" />
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
