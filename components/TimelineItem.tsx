
import React from 'react';
import { JournalEntry } from '../types';

interface TimelineItemProps {
    entry: JournalEntry;
}

const TimelineItem: React.FC<TimelineItemProps> = ({ entry }) => {
    const formattedDate = new Date(entry.date).toLocaleString('pl-PL', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });

    return (
        <div className="relative animate-fade-in">
             <div className="absolute -left-[43px] top-1.5 h-6 w-6 bg-white/30 rounded-full border-4 border-white/10 flex items-center justify-center text-lg">
                {entry.emoji}
            </div>
            <div className="bg-black/10 p-4 rounded-lg border border-white/10">
                <time className="text-sm font-medium text-white/70 mb-1 block">
                    {formattedDate}
                </time>
                <p className="text-white/90 italic mb-2">„{entry.mood}”</p>
                <p className="text-white/80 border-l-2 border-white/30 pl-3">
                    <span className="font-semibold text-white/90">AI:</span> {entry.response}
                </p>
            </div>
        </div>
    );
};

export default TimelineItem;
