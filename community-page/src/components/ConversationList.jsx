import React, { useState } from 'react';
import { MessageCircle, Heart, Eye, Filter, ChevronDown, Plus, Search, Send, Sparkles } from 'lucide-react';
import { cn } from '../lib/utils';

// Reusable Discussion Card Component
const DiscussionCard = ({ voteCount, title, category, categoryColor, children, badge }) => (
    <div className="bg-white rounded-[2rem] p-1 shadow-sm border border-gray-100 hover:shadow-xl hover:shadow-purple-900/5 transition-all duration-300 group">
        <div className="flex flex-col md:flex-row">
            {/* Vote/Status Strip - Responsive: Row on mobile, Col on desktop */}
            <div className="flex md:flex-col items-center justify-between md:justify-center p-4 gap-4 border-b md:border-b-0 md:border-r border-gray-50 text-gray-400 md:w-16 bg-gray-50/30 md:bg-transparent rounded-t-[2rem] md:rounded-none">
                <div className="flex md:flex-col items-center gap-1">
                    <ChevronDown size={20} className="rotate-180 hover:text-brand-orange cursor-pointer transition-colors" />
                    <span className="font-bold text-gray-900 text-lg">{voteCount}</span>
                    <ChevronDown size={20} className="hover:text-brand-purple cursor-pointer transition-colors" />
                </div>
            </div>

            <div className="flex-1 p-6 md:p-8">
                <div className="mb-6">
                    {badge && (
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-orange/10 text-brand-orange font-bold text-xs mb-3">
                            {badge}
                        </div>
                    )}
                    <h2 className="text-2xl font-bold text-gray-900 mb-2 group-hover:text-brand-purple transition-colors cursor-pointer leading-tight">
                        {title}
                    </h2>
                    {category && (
                        <p className="text-gray-500 font-medium flex items-center gap-2">
                            <span className={cn("w-2 h-2 rounded-full", categoryColor)}></span>
                            {category}
                        </p>
                    )}
                </div>

                {/* Content Body */}
                <div className="space-y-6">
                    {children}
                </div>

                {/* Action Bar - Standardized & Responsive */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mt-8 pt-6 border-t border-gray-50">
                    <div className="flex-1 flex items-center gap-2 bg-white border border-gray-200 rounded-full px-4 py-2 focus-within:ring-2 focus-within:ring-brand-purple/20 focus-within:border-brand-purple transition-all shadow-sm">
                        <input
                            type="text"
                            placeholder="Add to the discussion..."
                            className="w-full bg-transparent border-none outline-none text-sm placeholder-gray-400 min-h-[24px]"
                        />
                        <button className="text-brand-purple hover:bg-purple-50 p-1.5 rounded-full transition-colors shrink-0">
                            <Send size={16} />
                        </button>
                    </div>
                    <div className="flex justify-end gap-2">
                        <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors">
                            <Heart size={20} />
                        </button>
                        <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors">
                            <MessageCircle size={20} />
                        </button>
                    </div>
                </div>

            </div>
        </div>
    </div>
);

export default function ConversationList() {
    const [activeTab, setActiveTab] = useState('All Posts');

    return (
        <div className="w-full space-y-8">
            {/* Header Section */}
            <div className="relative">
                <div className="absolute inset-0 bg-brand-purple/5 blur-3xl rounded-full -z-10 w-3/4 h-3/4 translate-x-1/4 translate-y-1/4"></div>

                <div className="flex flex-col md:flex-row items-stretch md:items-center gap-4 bg-white/80 backdrop-blur-xl p-2 rounded-[2rem] shadow-sm border border-white/50 ring-1 ring-gray-100">
                    <div className="flex-1 relative group">
                        <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                            <Search className="text-gray-400 group-focus-within:text-brand-purple transition-colors" size={22} />
                        </div>
                        <input
                            type="text"
                            placeholder="Search Earcandy Community..."
                            className="w-full pl-12 pr-4 py-4 rounded-[1.5rem] bg-transparent text-gray-800 placeholder-gray-400 text-lg focus:outline-none focus:bg-gray-50/50 transition-all font-medium"
                        />
                    </div>
                    <div className="flex items-center gap-2 p-1">
                        <button className="hidden md:flex items-center justify-center w-12 h-12 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 transition-all">
                            <Filter size={20} />
                        </button>
                        <button className="px-8 py-3.5 bg-gray-900 text-white font-bold rounded-[1.5rem] hover:bg-black hover:scale-[1.02] active:scale-[0.98] transition-all shadow-lg shadow-gray-200">
                            Sign In
                        </button>
                    </div>
                </div>
            </div>

            {/* Navigation Tabs */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
                {['All Posts', 'Category', 'Latest', 'Top'].map((tab) => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={cn(
                            "px-6 py-2.5 rounded-full font-medium transition-all duration-300 whitespace-nowrap",
                            activeTab === tab
                                ? "bg-gray-900 text-white shadow-lg shadow-gray-200 scale-105"
                                : "bg-white text-gray-500 hover:bg-gray-50 hover:text-brand-purple"
                        )}
                    >
                        {tab === 'Category' ? (
                            <span className="flex items-center gap-2">
                                Category <ChevronDown size={14} />
                            </span>
                        ) : tab}
                    </button>
                ))}
            </div>

            {/* Feature Banner */}
            <div className="relative w-full rounded-[2.5rem] p-10 md:p-14 overflow-hidden group">
                <div className="absolute inset-0 bg-linear-to-br from-[#E0C3FC] via-[#8EC5FC] to-[#C4A7E7] opacity-90 transition-all duration-700 group-hover:scale-105"></div>
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.15] mix-blend-overlay"></div>

                {/* Decorative circles */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                <div className="absolute bottom-0 left-0 w-48 h-48 bg-brand-orange/20 rounded-full blur-2xl translate-y-1/2 -translate-x-1/4"></div>

                <div className="relative z-10 flex flex-col md:flex-row items-center gap-8 text-center md:text-left">
                    <div className="flex-1 space-y-4">
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/30 backdrop-blur-md border border-white/20 text-white font-bold text-sm tracking-wide shadow-sm">
                            <Sparkles size={14} className="text-yellow-300" /> featured topic
                        </div>
                        <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight leading-[1.1] drop-shadow-sm">
                            Hearing Loss 101
                        </h2>
                        <p className="text-white/90 text-xl font-medium leading-relaxed max-w-xl">
                            Simple, friendly explanations of types of hearing loss, symptoms people notice, early signs, and when to get checked.
                        </p>
                    </div>
                </div>
            </div>

            {/* Feed Header */}
            <div className="flex items-end justify-between px-2">
                <h3 className="text-3xl font-bold text-gray-900 tracking-tight">
                    Discussions
                    <span className="align-top text-xs font-bold text-brand-purple bg-brand-purple/10 px-2 py-1 rounded-full ml-2">124</span>
                </h3>
                <div className="text-sm text-gray-400 font-medium">Sorted by <span className="text-gray-900 underline decoration-gray-300 underline-offset-4">Relevance</span></div>
            </div>

            {/* Discussion Cards */}
            <div className="grid gap-6">

                {/* Card 1: Family History */}
                <DiscussionCard
                    voteCount={24}
                    title="Is Hearing Loss Genetic?"
                    category="Family History & Genetics"
                    categoryColor="bg-brand-cyan"
                >
                    {/* Thread Start */}
                    <div className="flex gap-4 group/item">
                        <div className="w-10 h-10 rounded-full bg-linear-to-br from-purple-400 to-indigo-500 flex items-center justify-center text-white font-bold shadow-md shadow-purple-200">D</div>
                        <div className="flex-1 bg-gray-50/50 rounded-2xl rounded-tl-none p-4 hover:bg-gray-50 transition-colors">
                            <div className="flex justify-between items-center mb-2">
                                <span className="font-bold text-gray-900">Davy</span>
                                <span className="text-xs font-semibold text-gray-400">1 day ago</span>
                            </div>
                            <p className="text-gray-600 leading-relaxed">It could be genetic. My grandfather had similar issues around this age.</p>
                        </div>
                    </div>

                    {/* Reply */}
                    <div className="flex gap-4">
                        <div className="w-10 h-10 rounded-full bg-linear-to-br from-pink-400 to-rose-500 flex items-center justify-center text-white font-bold shadow-md shadow-pink-200">N</div>
                        <div className="flex-1 bg-gray-50/50 rounded-2xl rounded-tl-none p-4 hover:bg-gray-50 transition-colors">
                            <div className="flex justify-between items-center mb-2">
                                <span className="font-bold text-gray-900">n44121073</span>
                                <span className="text-xs font-semibold text-gray-400">8 days ago</span>
                            </div>
                            <p className="text-gray-600 leading-relaxed">helo, thanks for sharing</p>
                        </div>
                    </div>
                </DiscussionCard>

                {/* Card 2: Memory & Focus */}
                <DiscussionCard
                    voteCount={8}
                    title="Can Hearing Loss Affect Memory and Focus?"
                    category="Brain Health"
                    categoryColor="bg-brand-orange"
                >
                    <div className="p-6 bg-brand-purple/5 dashed border-2 border-brand-purple/10 rounded-2xl text-center">
                        <p className="text-gray-500 mb-4 font-medium">No replies yet. Be the first to share your thoughts!</p>
                        <button className="px-6 py-2 bg-white text-gray-900 font-bold rounded-xl shadow-sm border border-gray-200 hover:border-brand-purple hover:text-brand-purple transition-all">
                            Start Discussion
                        </button>
                    </div>
                </DiscussionCard>

                {/* Card 3: Sudden vs Gradual */}
                <DiscussionCard
                    voteCount={15}
                    title="Sudden vs Gradual Hearing Loss"
                    category="Symptoms & Diagnosis"
                    categoryColor="bg-brand-pink"
                >
                    <p className="text-gray-600 text-lg leading-relaxed">
                        What’s normal, what’s not, and when to act quickly. I've noticed some changes recently and I'm not sure if I should be worried.
                    </p>
                </DiscussionCard>

                {/* Card 4: Types of Hearing Loss */}
                <DiscussionCard
                    voteCount={42}
                    title="Types of Hearing Loss Explained Simply"
                    category="Education"
                    categoryColor="bg-brand-cyan"
                >
                    <p className="text-gray-600 text-lg leading-relaxed">
                        Sensorineural, conductive, and mixed — in plain English. Here is a breakdown for anyone confused by the medical terms.
                    </p>
                </DiscussionCard>

                {/* Card 5: Hearing 101 */}
                <DiscussionCard
                    voteCount={29}
                    title="When did you first notice your hearing wasn’t as strong as it used to be?"
                    badge="Hearing 101"
                >
                    <p className="text-gray-600 text-lg leading-relaxed">
                        Sharing our stories helps us realize we aren't alone. For me, it was in a crowded restaurant last year.
                    </p>
                </DiscussionCard>

            </div>
        </div>
    );
}
