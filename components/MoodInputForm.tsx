
import React, { useState } from 'react';
import Loader from './Loader';

interface MoodInputFormProps {
    onSubmit: (mood: string) => void;
    isLoading: boolean;
}

const MoodInputForm: React.FC<MoodInputFormProps> = ({ onSubmit, isLoading }) => {
    const [mood, setMood] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (mood.trim() && !isLoading) {
            onSubmit(mood.trim());
            setMood('');
        }
    };

    return (
        <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-6 shadow-2xl">
            <form onSubmit={handleSubmit}>
                <label htmlFor="mood-input" className="block text-lg font-medium mb-2">
                    Jak się dziś czujesz?
                </label>
                <textarea
                    id="mood-input"
                    value={mood}
                    onChange={(e) => setMood(e.target.value)}
                    placeholder="Opisz swój nastrój, np. 'czuję się zestresowany' lub 'mam dzisiaj dużo energii'..."
                    className="w-full h-28 p-3 bg-black/20 rounded-lg border-2 border-transparent focus:border-white/50 focus:outline-none focus:ring-0 transition-all placeholder:text-white/50 resize-none"
                    disabled={isLoading}
                />
                <button
                    type="submit"
                    disabled={isLoading || !mood.trim()}
                    className="w-full mt-4 bg-white/20 hover:bg-white/30 disabled:bg-white/10 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-lg transition-all duration-300 ease-in-out transform hover:scale-105 flex items-center justify-center gap-2"
                >
                    {isLoading ? <Loader /> : 'Wyślij i uzyskaj wsparcie'}
                </button>
            </form>
        </div>
    );
};

export default MoodInputForm;
