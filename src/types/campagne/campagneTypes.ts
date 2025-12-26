
export interface CampaignMonth {
  idPeriode: number;
  idExercice: number;
  anneeExercice: number;
  mois: string;
  debut: string;
  fin: string;
  nbSem: number;
  periodeLabel: string | null;
  statut: number | null;
  ptravail: number | null;
  semD: number | null;
  semF: number | null;
  moisD: number | null;
  moisF: number | null;
}



export interface CreateCampagneData {
  idExercice: number;
  mois: string;
  debut: string;
  fin: string;
  nbSem: number;
  semD: number;
  semF: number;
  periodeLabel: string;
}

export interface CampaignFormData {
  idExercice: number;
  mois: string;
  debut: string;
  fin: string;
  nbSem: number;
  semaineDebut: string;
  semaineFin: string;
  periode: string;
}

export interface PeriodeOuverte {
  idPeriode: number;
  idExercice: number;
  mois: string;
  debut: string;
  fin: string;
  nbSem: number;
  periodeLabel: string;
  statut: string;
  semD: number;
  semF: number;
  moisD: number | null;
  moisF: number | null;
  ptravail: any | null;
  debutReel: string | null;
  finReel: string | null;
  exercice: any | null;
}