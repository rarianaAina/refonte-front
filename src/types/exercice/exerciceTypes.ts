export interface Exercice {
  idExercice: number;
  annee: number;
  debut: string;
  fin: string;
  statut: number | null;
}

export interface ExerciceFormData {
  annee: string;
  dateDebut: string;
  dateFin: string;
}