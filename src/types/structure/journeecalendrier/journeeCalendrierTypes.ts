export interface JourneeCalendrier {
    idJournee: number;
    code: string;
    jourDebut: string;
    jourFin: string;
    debutNuit: string;
    finNuit: string;
    lm: number;
    mm: number;
    mj: number;
    jv: number;
    vs: number;
    sd: number;
    dl: number;
}

export interface CreateJourneeCalendrierData {
    code: string;
    jourDebut: string;
    jourFin: string;
    debutNuit: string;
    finNuit: string;
    lm: number;
    mm: number;
    mj: number;
    jv: number;
    vs: number;
    sd: number;
    dl: number;
}

export interface UpdateJourneeCalendrierData extends CreateJourneeCalendrierData { }