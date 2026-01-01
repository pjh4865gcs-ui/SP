import { useState } from 'react';
import { Target, ListOrdered, PenLine, GripVertical, Trash2, Plus } from 'lucide-react';

export default function Phase3() {
    const [outline, setOutline] = useState([
        { id: 1, type: 'intro', content: '' },
        { id: 2, type: 'point', content: '' },
        { id: 3, type: 'point', content: '' },
        { id: 4, type: 'conclusion', content: '' },
    ]);

    const addPoint = (index) => {
        const newPoint = { id: Date.now(), type: 'point', content: '' };
        const newOutline = [...outline];
        newOutline.splice(index + 1, 0, newPoint);
        setOutline(newOutline);
    };

    const removePoint = (index) => {
        const newOutline = outline.filter((_, i) => i !== index);
        setOutline(newOutline);
    };

    const updatePoint = (index, content) => {
        const newOutline = [...outline];
        newOutline[index].content = content;
        setOutline(newOutline);
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-full">
            {/* Left Column: Structuring (Big Idea & Outline) - Spans 5 columns */}
            <div className="lg:col-span-5 flex flex-col space-y-8 h-full overflow-y-auto pr-2">

                {/* Big Idea Section */}
                <section className="bg-white rounded-xl border-l-4 border-indigo-500 shadow-sm p-5 space-y-3">
                    <div className="flex items-center gap-2 text-indigo-900">
                        <Target className="w-5 h-5" />
                        <h3 className="font-bold text-lg">The Big Idea</h3>
                    </div>
                    <p className="text-xs text-indigo-600/80">
                        Summarize the entire message in a single, compelling sentence.
                    </p>
                    <textarea
                        className="w-full text-lg font-medium text-slate-800 border-none focus:ring-0 resize-none bg-indigo-50/30 rounded-lg p-3 placeholder:text-slate-300"
                        placeholder="e.g., God pursues us even when we run..."
                        rows={3}
                    />
                </section>

                {/* Outline Builder */}
                <section className="space-y-4">
                    <div className="flex items-center gap-2 text-slate-700 pb-2 border-b border-slate-200">
                        <ListOrdered className="w-5 h-5" />
                        <h3 className="font-bold">Sermon Outline</h3>
                    </div>

                    <div className="space-y-3">
                        {outline.map((item, index) => (
                            <div key={item.id} className="group relative">
                                <div className="flex items-start gap-3">
                                    <div className="pt-3 cursor-move text-slate-300 hover:text-slate-500">
                                        <GripVertical className="w-4 h-4" />
                                    </div>
                                    <div className="flex-1">
                                        <div className="text-xs font-bold text-slate-400 mb-1 uppercase tracking-wider flex justify-between">
                                            <span>{item.type}</span>
                                            {item.type === 'point' && (
                                                <button
                                                    onClick={() => removePoint(index)}
                                                    className="text-red-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                                                >
                                                    <Trash2 className="w-3 h-3" />
                                                </button>
                                            )}
                                        </div>
                                        <input
                                            className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:border-blue-400 focus:ring-2 focus:ring-blue-50 transition-all font-medium"
                                            placeholder={item.type === 'intro' ? "Introduction Hook..." : item.type === 'conclusion' ? "Call to Action..." : "Main Point..."}
                                            value={item.content}
                                            onChange={(e) => updatePoint(index, e.target.value)}
                                        />
                                    </div>
                                </div>
                                {/* Add button below points */}
                                {item.type !== 'conclusion' && (
                                    <div className="h-4 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity absolute -bottom-3 left-0 w-full z-10">
                                        <button
                                            onClick={() => addPoint(index)}
                                            className="bg-blue-500 text-white rounded-full p-0.5 hover:scale-110 transition-transform shadow-sm"
                                            title="Add Point Below"
                                        >
                                            <Plus className="w-3 h-3" />
                                        </button>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </section>
            </div>

            {/* Right Column: Drafting Workspace - Spans 7 columns */}
            <div className="lg:col-span-7 flex flex-col h-full bg-slate-50 rounded-2xl border border-slate-200 shadow-inner overflow-hidden">
                <div className="p-4 bg-white border-b border-slate-200 flex items-center justify-between">
                    <h3 className="font-semibold text-slate-700 flex items-center gap-2">
                        <PenLine className="w-4 h-4 text-emerald-600" />
                        Manuscript Editor
                    </h3>
                    <div className="flex gap-2">
                        <button className="text-xs bg-slate-100 hover:bg-slate-200 text-slate-600 px-3 py-1.5 rounded-md transition-colors">
                            Save Draft
                        </button>
                        <button className="text-xs bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1.5 rounded-md transition-colors shadow-sm">
                            Export PDF
                        </button>
                    </div>
                </div>
                <textarea
                    className="flex-1 w-full bg-transparent p-8 resize-none focus:outline-none text-slate-700 leading-relaxed text-lg font-serif"
                    placeholder="# Start writing your sermon here...&#10;&#10;Use this space to expand on your outline points, add illustrations, and write out your full manuscript."
                />
                <div className="p-2 border-t border-slate-200 bg-white text-xs text-slate-400 text-center">
                    Markdown Supported • 0 Words • ~0 min Preaching Time
                </div>
            </div>
        </div>
    );
}
