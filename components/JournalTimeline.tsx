
import React from 'react';
import { JournalEntry } from '../types';
import TimelineItem from './TimelineItem';

interface JournalTimelineProps {
    entries: JournalEntry[];
}

const JournalTimeline: React.FC<JournalTimelineProps> = ({ entries }) => {
    if (entries.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center h-full text-center text-white/70">
                <p className="text-lg">Brak wpisów.</p>
                <p className="mt-2">Zacznij od opisania swojego nastroju powyżej.</p>
            </div>
        );
    }

    return (
        <div className="overflow-y-auto pr-2 flex-grow">
            <div className="relative border-l-2 border-white/20 ml-4 pl-8 space-y-8">
                {entries.map((entry) => (
                    <TimelineItem key={entry.id} entry={entry} />
                ))}
            </div>
        </div>
    );
};

export default JournalTimeline;
