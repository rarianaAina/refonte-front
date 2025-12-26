export interface Organisation {
    idOrganisation: number;
    designation: string;
    intitule: string;
}

export interface CreateOrganisationData {
    idOrganisation: number;
    designation: string;
    intitule: string;
}

export interface UpdateOrganisationData {
    designation: string;
}