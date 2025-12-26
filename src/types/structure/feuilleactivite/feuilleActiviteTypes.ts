export interface ModelActivite {
    idModeleActivite: number;
    code: string;
    intitule: string;
}

export interface CreateModelActiviteData {
    idModeleActivite: number;
    code: string;
    intitule: string;
}

export interface UpdateModelActiviteData extends CreateModelActiviteData { }