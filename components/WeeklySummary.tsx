
import React, { useEffect, useState, useMemo } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { JournalEntry, WeeklySummaryData } from '../types';
import { getWeeklySummaryText } from '../services/geminiService';

interface WeeklySummaryProps {
    entries: JournalEntry[];
}

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#AF19FF', '#FF1943'];

const WeeklySummary: React.FC<WeeklySummaryProps> = ({ entries }) => {
    const [summaryText, setSummaryText] = useState<string>('Analizowanie nastrojów...');
    
    const weeklyEntries = useMemo(() => {
        const oneWeekAgo = new Date();
        oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
        return entries.filter(entry => new Date(entry.date) >= oneWeekAgo);
    }, [entries]);

    const chartData: WeeklySummaryData[] = useMemo(() => {
        if (weeklyEntries.length === 0) return [];
        
        const moodCounts = weeklyEntries.reduce((acc, entry) => {
            const emoji = entry.emoji || '❓';
            acc[emoji] = (acc[emoji] || 0) + 1;
            return acc;
        }, {} as Record<string, number>);

        return Object.entries(moodCounts).map(([name, value], index) => ({
            name,
            value,
            fill: COLORS[index % COLORS.length],
        }));
    }, [weeklyEntries]);
    
    useEffect(() => {
        const generateSummary = async () => {
            if (weeklyEntries.length > 0) {
                const text = await getWeeklySummaryText(weeklyEntries);
                setSummaryText(text);
            } else {
                setSummaryText("Brak wpisów w tym tygodniu, aby wygenerować podsumowanie.");
            }
        };
        generateSummary();
    }, [weeklyEntries]);


    if (weeklyEntries.length === 0) {
        return <p className="text-white/70 text-center">Dodaj wpis, aby zobaczyć swoje tygodniowe podsumowanie.</p>;
    }

    return (
        <div>
            <div style={{ width: '100%', height: 200 }}>
                <ResponsiveContainer>
                    <PieChart>
                        <Pie
                            data={chartData}
                            cx="50%"
                            cy="50%"
                            labelLine={false}
                            outerRadius={80}
                            fill="#8884d8"
                            dataKey="value"
                            nameKey="name"
                            label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                        >
                            {chartData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.fill} />
                            ))}
                        </Pie>
                        <Tooltip contentStyle={{ background: 'rgba(0,0,0,0.5)', border: 'none', borderRadius: '0.5rem' }}/>
                    </PieChart>
                </ResponsiveContainer>
            </div>
            <p className="text-center mt-4 text-white/90 italic">{summaryText}</p>
        </div>
    );
};

export default WeeklySummary;
