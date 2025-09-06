
import React, { useState, useEffect, useCallback } from 'react';
import { JournalEntry } from './types';
import { getMoodAnalysis } from './services/geminiService';
import MoodInputForm from './components/MoodInputForm';
import JournalTimeline from './components/JournalTimeline';
import WeeklySummary from './components/WeeklySummary';
import ExportButton from './components/ExportButton';
import { ArrowDownCircle, BarChart2, BookOpen } from 'lucide-react';

const App: React.FC = () => {
    const [entries, setEntries] = useState<JournalEntry[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        try {
            const storedEntries = localStorage.getItem('moodJournalEntries');
            if (storedEntries) {
                setEntries(JSON.parse(storedEntries));
            }
        } catch (e) {
            console.error("Failed to load entries from localStorage", e);
            setError("Nie udało się wczytać wpisów. Spróbuj odświeżyć stronę.");
        }
    }, []);

    const saveEntries = useCallback((newEntries: JournalEntry[]) => {
        try {
            localStorage.setItem('moodJournalEntries', JSON.stringify(newEntries));
        } catch (e) {
            console.error("Failed to save entries to localStorage", e);
            setError("Wystąpił błąd podczas zapisywania wpisu.");
        }
    }, []);

    const addEntry = async (mood: string) => {
        setIsLoading(true);
        setError(null);
        try {
            const { supportiveResponse, emoji } = await getMoodAnalysis(mood);

            const newEntry: JournalEntry = {
                id: Date.now(),
                date: new Date().toISOString(),
                mood,
                response: supportiveResponse,
                emoji,
            };

            const updatedEntries = [newEntry, ...entries];
            setEntries(updatedEntries);
            saveEntries(updatedEntries);

        } catch (err) {
            console.error(err);
            setError('Nie udało się uzyskać odpowiedzi od AI. Sprawdź swój klucz API i spróbuj ponownie.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen text-white p-4 sm:p-6 lg:p-8 flex flex-col items-center">
            <header className="text-center mb-8 animate-fade-in">
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
                    AI Mood Journal
                </h1>
                <p className="text-lg sm:text-xl text-white/80 mt-2">Twój osobisty mini-terapeuta</p>
            </header>

            <main className="w-full max-w-4xl grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="flex flex-col gap-8">
                    <section id="new-entry" className="animate-slide-in-from-bottom">
                        <MoodInputForm onSubmit={addEntry} isLoading={isLoading} />
                        {error && <p className="text-red-300 bg-red-900/50 p-3 rounded-lg mt-4 text-center">{error}</p>}
                    </section>

                    <section id="summary" className="animate-slide-in-from-bottom" style={{ animationDelay: '200ms' }}>
                         <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-6 shadow-2xl">
                            <h2 className="text-2xl font-semibold mb-4 flex items-center gap-3">
                                <BarChart2 size={28} />
                                Podsumowanie tygodnia
                            </h2>
                            <WeeklySummary entries={entries} />
                        </div>
                    </section>
                </div>

                <section id="timeline" className="lg:row-span-2 animate-slide-in-from-bottom" style={{ animationDelay: '400ms' }}>
                    <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-6 shadow-2xl h-full max-h-[80vh] flex flex-col">
                        <div className="flex justify-between items-center mb-4">
                             <h2 className="text-2xl font-semibold flex items-center gap-3">
                                <BookOpen size={28} />
                                Twoje wpisy
                            </h2>
                            <ExportButton entries={entries} />
                        </div>
                        <JournalTimeline entries={entries} />
                    </div>
                </section>
            </main>
             <footer className="text-center mt-12 text-white/60 animate-fade-in">
                <p>Stworzone z pasją dla Twojego dobrego samopoczucia.</p>
            </footer>
        </div>
    );
};

export default App;
