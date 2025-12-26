import { useState, useEffect } from 'react';
import type { Service, CreateServiceData, UpdateServiceData } from '../../../types/structure/organisation/organisationTypes';
import { serviceService } from '../../../services/structure/organisation/serviceService';

export const useService = () => {
    const [services, setServices] = useState<Service[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [saving, setSaving] = useState<boolean>(false);

    const loadServices = async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await serviceService.getServices();
            setServices(data);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Une erreur est survenue');
        } finally {
            setLoading(false);
        }
    };

    const createService = async (serviceData: CreateServiceData): Promise<boolean> => {
        try {
            setSaving(true);
            setError(null);
            const success = await serviceService.createService(serviceData);
            if (success) {
                await loadServices();
            }
            return true;
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Erreur lors de la création');
            return false;
        } finally {
            setSaving(false);
        }
    };

    const updateService = async (id: number, serviceData: UpdateServiceData): Promise<boolean> => {
        try {
            setSaving(true);
            setError(null);
            await serviceService.updateService(id, serviceData);
            await loadServices();
            return true;
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Erreur lors de la modification');
            return false;
        } finally {
            setSaving(false);
        }
    };

    const deleteService = async (id: string): Promise<boolean> => {
        try {
            setSaving(true);
            setError(null);
            await serviceService.deleteService(id);
            await loadServices();
            return true;
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Erreur lors de la suppression');
            return false;
        } finally {
            setSaving(false);
        }
    };

    useEffect(() => {
        loadServices();
    }, []);

    return {
        services,
        loading,
        error,
        saving,
        createService,
        updateService,
        deleteService,
        refreshServices: loadServices
    };
};