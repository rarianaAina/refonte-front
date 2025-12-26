import { useTypesSemaine } from '../structure/typesemaine/useTypeSemaine';
import { usePlagesHoraire } from '../structure/plagehoraire/usePlagesHoraire';
import { useJourneesCalendrier } from '../structure/journeecalendrier/useJourneeCalendrier';
import { useGroupes } from '../structure/evenement/groupeevenement/useGroupeEvenement';

export const useModalData = () => {
    const { typesSemaine, loading: loadingTypes } = useTypesSemaine();
    const { plages, loading: loadingPlages } = usePlagesHoraire();
    const { journees, loading: loadingJournees } = useJourneesCalendrier();
    const { groupes, loading: loadingGroupes } = useGroupes();

    return {
        typesSemaine,
        plagesHoraire: plages,
        journeesCalendrier: journees,
        groupesEvenement: groupes,
        loadingTypes,
        loadingPlages,
        loadingJournees,
        loadingGroupes,
        loading: loadingTypes || loadingPlages || loadingJournees || loadingGroupes
    };
};