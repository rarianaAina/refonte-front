export interface Evenement {
    idEvenement: number;
    code: string;
    intitule: string;
    natureAbsence?: number | null;
    considererWeek: boolean;
    considererJours: string[];
    droitParPeriode: boolean;
    reportParPeriode: boolean;
    milieuFin: 'M' | 'F' | 'MF';
    calculJournalier: boolean;
}

export interface CreateEvenementData {
    code: string;
    intitule: string;
    natureAbsence?: number | null;
    considererWeek: boolean;
    considererJours: string[];
    droitParPeriode: boolean;
    reportParPeriode: boolean;
    milieuFin: 'M' | 'F' | 'MF';
    calculJournalier: boolean;
}

export interface UpdateEvenementData extends CreateEvenementData { }