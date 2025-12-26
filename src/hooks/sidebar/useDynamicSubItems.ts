import { useState, useCallback } from 'react';
import type { MenuItem } from '../../types/sidebar/sidebarTypes';
import { sidebarService } from '../../services/sidebar/sidebarService';

export const useDynamicSubItems = () => {
    const [dynamicSubItems, setDynamicSubItems] = useState<Record<string, MenuItem[]>>({});
    const [loadingStates, setLoadingStates] = useState<Record<string, boolean>>({});

    const loadSubItems = useCallback(async (parentId: string): Promise<MenuItem[]> => {
        // Si déjà chargés, on retourne directement
        if (dynamicSubItems[parentId]) {
            return dynamicSubItems[parentId];
        }

        setLoadingStates(prev => ({ ...prev, [parentId]: true }));

        try {
            const subItems = await sidebarService.loadDynamicSubItems(parentId);
            console.log(`Sous-items chargés pour ${parentId}:`, subItems);
            setDynamicSubItems(prev => ({
                ...prev,
                [parentId]: subItems
            }));

            return subItems;
        } catch (error) {
            console.error(`Erreur lors du chargement des sous-items pour ${parentId}:`, error);
            return [];
        } finally {
            setLoadingStates(prev => ({ ...prev, [parentId]: false }));
        }
    }, [dynamicSubItems]);

    const getSubItems = useCallback((parentId: string): MenuItem[] => {
        return dynamicSubItems[parentId] || [];
    }, [dynamicSubItems]);

    const isLoading = useCallback((parentId: string): boolean => {
        return loadingStates[parentId] || false;
    }, [loadingStates]);

    return {
        loadSubItems,
        getSubItems,
        isLoading
    };
};