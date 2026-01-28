import React from 'react';
import { ArrowRight, CalendarDays, Plus } from 'lucide-react';
import { cn } from '../lib/utils';

export default function Sidebar() {
    return (
        <aside className="space-y-8 w-full sticky top-24">

            {/* Featured Event Widget */}
            <div className="bg-white rounded-[2rem] p-4 shadow-sm border border-gray-100 relative overflow-hidden group">
                <div className="w-full h-56 bg-gray-50 rounded-3xl mb-4 relative overflow-hidden group-hover:shadow-lg transition-all duration-500">
                    <div className="absolute inset-0 bg-linear-to-br from-purple-100/50 to-orange-100/50"></div>
                    <img
                        src="/img1-p.png"
                        alt="EarCandy Product"
                        className="absolute inset-0 w-full h-full object-contain p-4 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-700 ease-out z-10"
                    />
                    {/* Date Badge */}
                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-xl shadow-sm border border-white/50 flex flex-col items-center z-20">
                        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">JUN</span>
                        <span className="text-xl font-black text-gray-900 leading-none">30</span>
                    </div>
                </div>

                <div className="px-2 pb-2">
                    <h3 className="font-bold text-gray-900 text-xl leading-tight mb-2 group-hover:text-brand-purple transition-colors">
                        EarCandy – Sound That Moves You
                    </h3>
                    <p className="text-sm font-medium text-gray-500 flex items-center gap-2 mb-4">
                        <CalendarDays size={16} className="text-brand-orange" />
                        Mon, Jun 30, 2025
                    </p>
                    <button className="w-full py-3 rounded-xl bg-gray-900 text-white font-bold text-sm hover:bg-brand-purple hover:scale-[1.02] active:scale-[0.98] transition-all shadow-lg shadow-gray-200">
                        View Details
                    </button>
                </div>
            </div>

            {/* Upcoming Events List */}
            <div className="space-y-4">
                <div className="flex items-center justify-between px-2">
                    <h3 className="font-bold text-gray-900 text-lg">Upcoming Events</h3>
                </div>
                <div className="space-y-3">
                    <EventItem
                        title="EarCandy – Sound That Moves You"
                        date="Mon, Jun 30, 2025"
                    />
                    <EventItem
                        title="EarCandy – Hear Every Detail"
                        date="Mon, Jun 30, 2025"
                    />
                    <EventItem
                        title="EarCandy – The Ultimate Audio Experience"
                        date="Mon, Jun 30, 2025"
                    />
                    <EventItem
                        title="earCandy: The AI-Powered Sound Companion That Adapts To Your Life"
                        date="Mon, Jun 30, 2025"
                    />
                    <EventItem
                        title="Tech Expo 2025"
                        date="Mon, Jun 30, 2025"
                    />
                </div>
            </div>

            {/* Profile/Account Widget */}
            <div className="relative rounded-[2rem] p-8 overflow-hidden group">
                {/* Glass Background */}
                <div className="absolute inset-0 bg-white/80 backdrop-blur-xl border border-white/60 shadow-lg shadow-purple-900/5 transition-all duration-500 group-hover:shadow-purple-900/10"></div>
                <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-brand-purple via-brand-pink to-brand-orange"></div>

                <div className="relative z-10 text-center">
                    <p className="text-gray-500 text-sm mb-6 font-medium">
                        Help other members get to know you better!
                    </p>

                    <div className="flex items-center justify-center -space-x-3 mb-6">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-gray-200 overflow-hidden shadow-sm ring-1 ring-gray-100">
                                <img src={`https://i.pravatar.cc/150?img=${i + 10}`} alt="User" className="w-full h-full object-cover grayscale opacity-70" />
                            </div>
                        ))}
                        <div className="w-8 h-8 rounded-full border-2 border-white bg-gray-50 flex items-center justify-center text-[10px] font-bold text-gray-400 ring-1 ring-gray-100">
                            +42
                        </div>
                    </div>

                    <button className="w-full py-3.5 rounded-xl bg-gray-900 text-white font-bold text-sm hover:bg-black hover:scale-[1.02] active:scale-[0.98] transition-all shadow-lg shadow-gray-200 flex items-center justify-center gap-2">
                        Get Started <ArrowRight size={14} />
                    </button>
                </div>
            </div>

        </aside>
    );
}

const EventItem = ({ title, date }) => (
    <div className="flex items-center gap-4 p-3 rounded-2xl hover:bg-white border border-transparent hover:border-gray-100 hover:shadow-lg hover:shadow-purple-900/5 transition-all duration-300 group cursor-pointer relative">
        <div className="w-14 h-14 shrink-0 rounded-2xl overflow-hidden shadow-sm border border-gray-100 relative group-hover:rotate-3 transition-transform">
            <img src="/avatar-man.png" alt={title} className="w-full h-full object-cover" />
        </div>
        <div className="flex-1 min-w-0 py-1">
            <h4 className="font-bold text-gray-900 text-sm leading-snug line-clamp-2 mb-1.5 group-hover:text-brand-purple transition-colors">
                {title}
            </h4>
            <div className="flex items-center gap-1.5 text-xs font-bold text-gray-400">
                <div className="p-1 rounded-md bg-brand-orange/10 text-brand-orange">
                    <CalendarDays size={12} />
                </div>
                {date}
            </div>
        </div>
    </div>
);
