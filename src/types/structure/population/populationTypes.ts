export interface Population {
    idPopulation: number;
    code: string;
    intitule: string;
    //flagInfosgenerales: number;
    idPlageHoraire: number;
    idJournee: number;
    droitHS: string;
    idRegle: number;
    idGroupAbs: number;
}

export interface CreatePopulationData {
    idPopulation: number;
    code: string;
    intitule: string;
    //flagInfosgenerales: number;
    idPlageHoraire: number;
    idJournee: number;
    droitHS: string;
    idRegle: number;
    idGroupAbs: number;
}

export interface UpdatePopulationData extends CreatePopulationData { }
