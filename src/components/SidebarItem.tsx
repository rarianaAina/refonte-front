import { useState, useEffect } from 'react';
import { useTranslation } from '../hooks/useTranslation';
import { getNestedProperty } from '../utils/translationHelper';
import type { MenuItem } from '../types/sidebar/sidebarTypes';
import { useDynamicSubItems } from '../hooks/sidebar/useDynamicSubItems';

interface SidebarItemProps {
    item: MenuItem;
    activeItem: string;
    onItemClick: (itemId: string) => void;
    level?: number;
}

export const SidebarItem = ({ item, activeItem, onItemClick, level = 0 }: SidebarItemProps) => {
    const { t } = useTranslation();
    const { loadSubItems, getSubItems, isLoading } = useDynamicSubItems();
    const [isExpanded, setIsExpanded] = useState(false);
    const [currentSubItems, setCurrentSubItems] = useState<MenuItem[]>([]);

    // Déterminer le type de sous-items
    const hasStaticSubItems = Boolean(item.subItems && item.subItems.length > 0);
    const hasDynamicSubItems = Boolean(item.hasDynamicSubItems);
    const hasSubItems = hasStaticSubItems || hasDynamicSubItems;

    // Charger les sous-items dynamiques quand nécessaire
    useEffect(() => {
        const loadDynamicItems = async () => {
            if (hasDynamicSubItems && isExpanded) {
                try {
                    const dynamicItems = await loadSubItems(item.id);
                    setCurrentSubItems(dynamicItems);
                } catch (error) {
                    console.error(`Erreur chargement sous-items pour ${item.id}:`, error);
                    setCurrentSubItems([]);
                }
            }
        };

        loadDynamicItems();
    }, [hasDynamicSubItems, isExpanded, item.id, loadSubItems]);

    // Déterminer quels sous-items afficher
    const subItemsToDisplay = hasStaticSubItems ? item.subItems! : currentSubItems;
    const shouldShowSubItems = isExpanded && subItemsToDisplay.length > 0;

    const handleItemClick = async () => {
        if (hasSubItems) {
            // Pour les items avec sous-items, on toggle l'expansion
            setIsExpanded(!isExpanded);

            // Précharger les sous-items dynamiques si on expande
            if (hasDynamicSubItems && !isExpanded) {
                try {
                    const dynamicItems = await loadSubItems(item.id);
                    setCurrentSubItems(dynamicItems);
                } catch (error) {
                    console.error(`Erreur préchargement sous-items pour ${item.id}:`, error);
                    setCurrentSubItems([]);
                }
            }
        } else {
            // Pour les items sans sous-items, on déclenche l'action
            onItemClick(item.id);
        }
    };

    return (
        <div className={`sidebar-item-container level-${level}`}>
            <button
                className={`sidebar-item ${activeItem === item.id ? 'active' : ''} ${hasSubItems ? 'has-subitems' : ''}`}
                onClick={handleItemClick}
                disabled={isLoading(item.id)}
            >
                <span className="sidebar-item-text">
                    {getNestedProperty(t, item.labelKey)}
                    {isLoading(item.id) && ' (chargement...)'}
                </span>

                {/* Afficher le chevron seulement si l'item a des sous-items */}
                {hasSubItems && (
                    <svg
                        width="12"
                        height="12"
                        viewBox="0 0 12 12"
                        fill="currentColor"
                        className={`sidebar-subitem-chevron ${isExpanded ? 'expanded' : ''}`}
                    >
                        <path
                            fillRule="evenodd"
                            d="M4.293 4.293a1 1 0 011.414 0L8 7.586l2.293-2.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z"
                            clipRule="evenodd"
                        />
                    </svg>
                )}
            </button>

            {/* Afficher les sous-items si expandé et qu'il y en a */}
            {shouldShowSubItems && (
                <div className="sidebar-subitems">
                    {subItemsToDisplay.map((subItem) => (
                        <SidebarItem
                            key={subItem.id}
                            item={subItem}
                            activeItem={activeItem}
                            onItemClick={onItemClick}
                            level={level + 1}
                        />
                    ))}
                </div>
            )}
        </div>
    );
};