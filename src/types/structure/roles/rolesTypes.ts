export interface RoleData {
    idRole: number;
    intitule: string;
}

export interface CreateRoleData {
    idRole: number;
    intitule: string;
}

export interface UpdateRoleData extends CreateRoleData { }