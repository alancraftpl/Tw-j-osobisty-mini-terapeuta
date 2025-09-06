
import React from 'react';
import { JournalEntry } from '../types';
import { Download } from 'lucide-react';

interface ExportButtonProps {
    entries: JournalEntry[];
}

const ExportButton: React.FC<ExportButtonProps> = ({ entries }) => {
    const handleExport = () => {
        if (entries.length === 0) {
            alert('Dziennik jest pusty. Nie ma nic do wyeksportowania.');
            return;
        }

        const header = "Mój Dziennik Nastrojów AI\n============================\n\n";
        
        const content = entries
            .slice() // Create a copy
            .reverse() // Oldest first
            .map(entry => {
                const date = new Date(entry.date).toLocaleString('pl-PL');
                return `Data: ${date}\nNastrój: ${entry.mood}\nEmoji: ${entry.emoji}\nOdpowiedź AI: ${entry.response}\n\n----------------------------\n`;
            })
            .join('');

        const blob = new Blob([header + content], { type: 'text/plain;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        const formattedDate = new Date().toISOString().split('T')[0];
        link.download = `dziennik-nastrojow-${formattedDate}.txt`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    };

    return (
        <button
            onClick={handleExport}
            className="bg-white/10 hover:bg-white/20 text-white font-semibold py-2 px-4 rounded-lg transition-colors duration-300 flex items-center gap-2 text-sm"
            title="Eksportuj dziennik do pliku TXT"
        >
            <Download size={16} />
            <span>Eksportuj</span>
        </button>
    );
};

export default ExportButton;
