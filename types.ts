
export interface JournalEntry {
    id: number;
    date: string;
    mood: string;
    response: string;
    emoji: string;
}

export interface MoodAnalysisResponse {
    supportiveResponse: string;
    emoji: string;
}

export interface WeeklySummaryData {
    name: string;
    value: number;
    fill: string;
}
