export interface Pointeuse {
    idPointeuse: number;
    nomPointeuse: string;
    ipAdresse: string;
    typePointeuseId: number;
    mask: string;
    gateway: string;
    servIp: string;
    mac: string;
    sno: string;
    statutId: number;
    mdpPointeuse: string;
    port: number;
    userPointeuse: string;
    formatDate: number;
}

export interface TypePointeuse {
    idTypePointeuse: number;
    marque: string;
    intitule: string;
}

export interface StatutPointeuse {
    idStatut: number;
    code: number;
    libelle: string;
}