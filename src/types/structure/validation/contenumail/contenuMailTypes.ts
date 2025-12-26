export interface ContenuMail {
    idContenuMail: number;
    entete: string;
    introduction: string;
    matricule: number;
    demandeur: number;
    poste: number;
    motif: number;
    nature: number;
    dateDebut: number;
    dateFin: number;
    nbJour: number;
    dateCreation: number;
    dateReprise: number;
    remerciement: string;
    idEtape: number;
    tsEtape: number;
    mailCCi: string;
}

export interface CreateContenuMailData {
    entete: string;
    introduction: string;
    matricule: number;
    demandeur: number;
    poste: number;
    motif: number;
    nature: number;
    dateDebut: number;
    dateFin: number;
    nbJour: number;
    dateCreation: number;
    dateReprise: number;
    remerciement: string;
    idEtape: number;
    tsEtape: number;
    mailCCi: string;
}

export interface UpdateContenuMailData extends Partial<CreateContenuMailData> { }