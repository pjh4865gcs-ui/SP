import { useState } from 'react';
import { Network, ArrowRightLeft, HeartCrack, Sparkles, Plus, X } from 'lucide-react';

export default function Phase2() {
    const [principles, setPrinciples] = useState(['']);

    const addPrinciple = () => {
        setPrinciples([...principles, '']);
    };

    const updatePrinciple = (index, value) => {
        const newPrinciples = [...principles];
        newPrinciples[index] = value;
        setPrinciples(newPrinciples);
    };

    const removePrinciple = (index) => {
        if (principles.length === 1) return;
        const newPrinciples = principles.filter((_, i) => i !== index);
        setPrinciples(newPrinciples);
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 h-full">
            {/* Left Column: Theological Principles (The Bridge) */}
            <div className="flex flex-col h-full space-y-6">
                <div>
                    <h3 className="text-lg font-semibold text-slate-800 flex items-center gap-2 mb-2">
                        <Network className="w-5 h-5 text-indigo-600" />
                        The Theological Bridge
                    </h3>
                    <p className="text-sm text-slate-500 mb-4">
                        What is the timeless truth? Convert the specific situation of the text into a universal principle that applies to all believers.
                    </p>

                    <div className="bg-indigo-50 border border-indigo-100 rounded-lg p-4 mb-6">
                        <h4 className="font-bold text-indigo-800 text-sm mb-2">Interpretation Guidelines:</h4>
                        <ul className="text-xs text-indigo-700 space-y-1 list-disc list-inside">
                            <li>Is it reflected in the text?</li>
                            <li>Is it timeless and not tied to a specific culture?</li>
                            <li>Does it agree with the rest of Scripture?</li>
                            <li>Is it relevant to both the original and modern audience?</li>
                        </ul>
                    </div>
                </div>

                <div className="flex-1 overflow-auto space-y-3 pr-2">
                    {principles.map((principle, index) => (
                        <div key={index} className="group flex gap-2 animate-in slide-in-from-left duration-300">
                            <div className="flex-none pt-3">
                                <div className="w-6 h-6 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-xs font-bold">
                                    {index + 1}
                                </div>
                            </div>
                            <textarea
                                value={principle}
                                onChange={(e) => updatePrinciple(index, e.target.value)}
                                placeholder="Draft your theological principle here..."
                                className="flex-1 p-3 rounded-lg border border-slate-200 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-50 transition-all resize-none shadow-sm min-h-[100px]"
                            />
                            <button
                                onClick={() => removePrinciple(index)}
                                className="self-start mt-2 text-slate-300 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        </div>
                    ))}
                    <button
                        onClick={addPrinciple}
                        className="w-full py-3 border-2 border-dashed border-slate-200 rounded-lg text-slate-400 hover:border-indigo-300 hover:text-indigo-600 hover:bg-indigo-50 transition-all flex items-center justify-center gap-2 text-sm font-medium"
                    >
                        <Plus className="w-4 h-4" />
                        Add Another Principle
                    </button>
                </div>
            </div>

            {/* Right Column: FCF & Gospel Connection */}
            <div className="flex flex-col h-full bg-slate-50 rounded-xl border border-slate-200 p-6 space-y-6">
                <h3 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
                    <ArrowRightLeft className="w-5 h-5 text-rose-600" />
                    Gospel Connection
                </h3>

                <div className="grid grid-rows-2 gap-6 h-full">
                    {/* FCF */}
                    <div className="flex flex-col">
                        <label className="flex items-center gap-2 text-sm font-bold text-slate-700 mb-2">
                            <HeartCrack className="w-4 h-4 text-rose-500" />
                            Fallen Condition Focus (FCF)
                        </label>
                        <p className="text-xs text-slate-500 mb-2">
                            What human brokenness or sin does this text reveal that requires God's grace?
                        </p>
                        <textarea
                            className="flex-1 w-full p-4 rounded-lg border border-slate-200 focus:border-rose-300 focus:ring-4 focus:ring-rose-50 transition-all resize-none text-sm"
                            placeholder="e.g., We are prone to wander and seek security in temporary things..."
                        />
                    </div>

                    {/* God's Answer */}
                    <div className="flex flex-col">
                        <label className="flex items-center gap-2 text-sm font-bold text-slate-700 mb-2">
                            <Sparkles className="w-4 h-4 text-emerald-500" />
                            God's Answer / Grace
                        </label>
                        <p className="text-xs text-slate-500 mb-2">
                            How does God provide the solution in Christ? What is the redemptive hope?
                        </p>
                        <textarea
                            className="flex-1 w-full p-4 rounded-lg border border-slate-200 focus:border-emerald-300 focus:ring-4 focus:ring-emerald-50 transition-all resize-none text-sm"
                            placeholder="e.g., The Good Shepherd lays down His life to restore our souls..."
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}
