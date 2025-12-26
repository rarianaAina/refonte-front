
export interface TypeSanction {
    idTypeSanction: number;
    codeTypeSanction: string;
    intitule: string;

}

export interface CreateTypeSanctionData {
    idTypeSanction: number;
    codeTypeSanction: string;
    intitule: string;
}

export interface UpdateTypeSanctionData extends CreateTypeSanctionData { }