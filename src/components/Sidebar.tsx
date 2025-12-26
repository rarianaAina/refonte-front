import { useState } from 'react';
import { useTranslation } from '../hooks/useTranslation';
import { sidebarSections } from '../data/menuItems';
import { getNestedProperty } from '../utils/translationHelper';
import type { SidebarSection as SidebarSectionType, MenuItem } from '../types/sidebar/sidebarTypes';
import { SidebarItem } from './SidebarItem';
import '../styles/sidebar.css';
import IconParametres from '../assets/MenuIcons/IconParametres.svg'
interface SidebarProps {
  activeItem?: string;
  onItemClick?: (itemId: string) => void;
  isVisible?: boolean;
}

export const Sidebar = ({
  activeItem = 'etablissement',
  onItemClick,
  isVisible = true,
}: SidebarProps) => {
  const { t } = useTranslation();
  const [expandedSection, setExpandedSection] = useState<string | null>('parameters');

  const handleSectionClick = (sectionId: string) => {
    // Fermer la section si elle est déjà ouverte, sinon ouvrir la nouvelle (ce qui fermera automatiquement les autres)
    setExpandedSection(prev => prev === sectionId ? null : sectionId);
  };

  const handleItemClick = (itemId: string) => {
    if (onItemClick) {
      onItemClick(itemId);
    }
  };

  const isSectionExpanded = (sectionId: string): boolean => {
    return expandedSection === sectionId;
  };

  if (!isVisible) {
    return null;
  }

  return (
    <aside className="sidebar">
      {sidebarSections.map((section: SidebarSectionType) => {
        const isExpanded = isSectionExpanded(section.id);
        return (
          <div key={section.id} className="sidebar-section">
            <div
              className="sidebar-title"
              onClick={() => handleSectionClick(section.id)}
            >
              <div className="sidebar-title-content">
                <img src={IconParametres} alt="" />
                { }
                <span className="sidebar-title-text">
                  {getNestedProperty(t, section.titleKey)}
                </span>
              </div>
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="currentColor"
                className={`sidebar-chevron ${isExpanded ? 'expanded' : ''}`}
              >
                <path
                  fillRule="evenodd"
                  d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                  clipRule="evenodd"
                />
              </svg>
            </div>

            {isExpanded && (
              <nav className="sidebar-menu">
                {section.menuItems.map((item) => (
                  <SidebarItem
                    key={item.id}
                    item={item}
                    activeItem={activeItem}
                    onItemClick={handleItemClick}
                  />
                ))}
              </nav>
            )}
          </div>
        );
      })}
    </aside>
  );
};