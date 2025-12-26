export const calculateWeeksBetweenDates = (startDate: string, endDate: string): number => {
  const start = new Date(startDate);
  const end = new Date(endDate);
  
  // Calculer la différence en millisecondes
  const diffTime = Math.abs(end.getTime() - start.getTime());
  
  // Convertir en jours
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
  // Calculer le nombre de semaines (arrondi à l'entier supérieur)
  const weeks = Math.ceil(diffDays / 7);
  
  return weeks;
};