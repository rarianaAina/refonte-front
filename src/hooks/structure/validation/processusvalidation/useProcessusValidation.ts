import { useState, useEffect } from 'react';
import type {
    ProcessusValidation,
    CreateProcessusValidationData,
    UpdateProcessusValidationData,
    ProcessusEtape,
    ProcessusNature
} from '../../../../types/structure/validation/processusvalidation/processusValidationTypes';
import { processusValidationService } from '../../../../services/structure/validation/processusvalidation/processusValidationService';
import { processusEtapeService } from '../../../../services/structure/validation/processusvalidation/processusetape/processusEtapeService';
import { processusNatureService } from '../../../../services/structure/validation/processusvalidation/processusnature/processusNatureService';

export const useProcessusValidation = () => {
    const [processusValidation, setProcessusValidation] = useState<ProcessusValidation[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    const loadProcessusValidation = async () => {
        try {
            setLoading(true);
            setError(null);
            console.log('Chargement des processus...');

            const data = await processusValidationService.getProcessusValidation();
            console.log('Données reçues du service:', data);

            // CORRECTION: Conserver les valeurs null telles quelles
            const validatedData = (Array.isArray(data) ? data : [])
                .map((item) => ({
                    idProcessus: Number(item?.idProcessus) || 0,
                    nomProc: String(item?.nomProc || 'Nom inconnu'),
                    // CORRECTION IMPORTANTE: Garder null si c'est null, sinon convertir en nombre
                    idPopulation: item?.idPopulation === null ? null : (Number(item?.idPopulation) || null),
                    idDepartement: item?.idDepartement === null ? null : (Number(item?.idDepartement) || null),
                    structure: Number(item?.structure) || 0
                }))
                .filter(item => item.idProcessus > 0);

            console.log('Données validées AVEC NULLS:', validatedData);
            setProcessusValidation(validatedData);

        } catch (err) {
            console.error('Erreur lors du chargement des processus:', err);
            setError(err instanceof Error ? err.message : 'Une erreur est survenue lors du chargement des processus de validation');
            setProcessusValidation([]);
        } finally {
            setLoading(false);
        }
    };

    const createProcessusValidation = async (processusData: CreateProcessusValidationData & {
        etapes?: ProcessusEtape[];
        natures?: ProcessusNature[];
    }): Promise<boolean> => {
        try {
            setError(null);
            console.log('Données envoyées pour créer le processus:', processusData);

            // 1. Extraire les données du processus (sans les étapes et natures)
            const { etapes, natures, ...processusDataForApi } = processusData;

            // 2. Créer le processus
            const success = await processusValidationService.createProcessusValidation(processusDataForApi);

            if (success) {
                console.log('Processus créé avec succès, rechargement des données...');

                // 3. Recharger pour obtenir l'ID du nouveau processus
                await loadProcessusValidation();

                // 4. Récupérer le nouveau processus créé (le dernier)
                const newProcessusList = await processusValidationService.getProcessusValidation();
                const newProcessus = newProcessusList[newProcessusList.length - 1];

                if (newProcessus) {
                    const processId = newProcessus.idProcessus;

                    // 5. Si des étapes sont fournies, les créer
                    if (etapes && etapes.length > 0) {
                        console.log('Création des étapes pour le processus:', processId);
                        const etapesWithProcessusId = etapes.map(etape => ({
                            ...etape,
                            idProcessus: processId
                        }));
                        await processusEtapeService.syncProcessusEtapes(processId, etapesWithProcessusId);
                        console.log('Étapes créées avec succès');
                    }

                    // 6. Si des natures sont fournies, les créer
                    if (natures && natures.length > 0) {
                        console.log('Création des natures pour le processus:', processId);

                        // Pour chaque nature, nous devons peut-être traiter idNature spécifiquement
                        const naturesWithProcessusId = natures.map(nature => ({
                            ...nature,
                            idProcessus: processId
                        }));

                        // Note: L'API peut nécessiter un traitement par nature individuellement
                        // ou via une fonction sync similaire aux étapes
                        for (const nature of naturesWithProcessusId) {
                            // Si nous avons besoin de créer chaque nature individuellement
                            if (nature.idNature > 0) {
                                await processusNatureService.saveProcessusNature({
                                    idProcNature: 0, // Nouveau
                                    idProcessus: processId,
                                    idNature: nature.idNature
                                });
                            }
                        }
                        console.log('Natures créées avec succès');
                    }
                }

                return true;
            }

            return false;
        } catch (err) {
            console.error('Erreur lors de la création du processus:', err);
            setError(err instanceof Error ? err.message : 'Erreur lors de la création du processus de validation');
            return false;
        }
    };

    const updateProcessusValidation = async (id: number, processusData: UpdateProcessusValidationData & {
        etapes?: ProcessusEtape[];
        natures?: ProcessusNature[];
    }): Promise<boolean> => {
        try {
            setError(null);
            console.log('Mise à jour du processus:', id, processusData);

            // 1. Extraire les données
            const { etapes, natures, ...processusDataForApi } = processusData;

            // 2. Mettre à jour le processus
            await processusValidationService.updateProcessusValidation(id, processusDataForApi);

            // 3. Si des étapes sont fournies, les mettre à jour
            if (etapes && etapes.length > 0) {
                console.log('Mise à jour des étapes pour le processus:', id);
                await processusEtapeService.syncProcessusEtapes(id, etapes);
            }

            // 4. Si des natures sont fournies, les mettre à jour
            if (natures && natures.length > 0) {
                console.log('Mise à jour des natures pour le processus:', id);

                // Note: Selon votre API, vous pourriez avoir besoin d'une approche différente
                // Option 1: Supprimer toutes les natures existantes et recréer
                try {
                    // D'abord, récupérer les natures existantes
                    const existingNatures = await processusNatureService.getProcessusNatures(id, 0);

                    // Supprimer les anciennes natures
                    for (const nature of existingNatures) {
                        await processusNatureService.deleteProcessusNature(nature.idProcNature);
                    }

                    // Créer les nouvelles natures
                    for (const nature of natures) {
                        if (nature.idNature > 0) {
                            await processusNatureService.saveProcessusNature({
                                idProcNature: 0, // Nouveau
                                idProcessus: id,
                                idNature: nature.idNature
                            });
                        }
                    }
                } catch (error) {
                    console.warn('Erreur lors de la synchronisation des natures, poursuite sans interruption:', error);
                    // On continue même si la synchronisation des natures échoue
                    // car le processus principal a été mis à jour
                }
            }

            // 5. Recharger les données
            await loadProcessusValidation();

            return true;
        } catch (err) {
            console.error('Erreur lors de la mise à jour du processus:', err);
            setError(err instanceof Error ? err.message : 'Erreur lors de la modification du processus de validation');
            return false;
        }
    };

    const deleteProcessusValidation = async (id: number): Promise<boolean> => {
        try {
            setError(null);

            // Optionnel: Supprimer d'abord les étapes et natures associées
            try {
                // Supprimer les étapes associées
                const etapes = await processusEtapeService.getProcessusEtapes(id);
                for (const etape of etapes) {
                    await processusEtapeService.deleteProcessusEtape(etape.idProcEtape);
                }

                // Supprimer les natures associées (si vous avez une fonction pour les récupérer)
                const natures = await processusNatureService.getProcessusNatures(id, 0);
                for (const nature of natures) {
                    await processusNatureService.deleteProcessusNature(nature.idProcNature);
                }
            } catch (error) {
                console.warn('Erreur lors de la suppression des dépendances, poursuite:', error);
            }

            // Supprimer le processus
            await processusValidationService.deleteProcessusValidation(id);

            // Recharger la liste
            await loadProcessusValidation();

            return true;
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Erreur lors de la suppression du processus de validation');
            return false;
        }
    };

    // Fonction pour charger les étapes et natures d'un processus spécifique
    const loadProcessusDetails = async (idProcessus: number) => {
        try {
            console.log('Chargement des détails du processus:', idProcessus);

            const [etapes, natures] = await Promise.all([
                processusEtapeService.getProcessusEtapes(idProcessus),
                processusNatureService.getProcessusNatures(idProcessus, 0)
            ]);

            return {
                etapes: etapes.map((etape, index) => ({
                    idProcEtape: etape.idProcEtape || 0,
                    idProcessus: etape.idProcessus || idProcessus,
                    idEtape: etape.idEtape || 0,
                    initFinal: etape.initFinal || 0,
                    ordre: etape.ordre || (index + 1)
                })),
                natures: natures.map(nature => ({
                    idProcNature: nature.idProcNature || 0,
                    idProcessus: nature.idProcessus || idProcessus,
                    idNature: nature.idNature || 0
                }))
            };
        } catch (error) {
            console.error('Erreur lors du chargement des détails du processus:', error);
            return { etapes: [], natures: [] };
        }
    };

    useEffect(() => {
        loadProcessusValidation();
    }, []);

    return {
        processusValidation,
        loading,
        error,
        createProcessusValidation,
        updateProcessusValidation,
        deleteProcessusValidation,
        refreshProcessusValidation: loadProcessusValidation,
        loadProcessusDetails
    };
};