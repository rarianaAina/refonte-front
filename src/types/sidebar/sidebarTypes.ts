export interface MenuItem {
  id: string;
  labelKey: string;
  hasDynamicSubItems?: boolean;
  subItems?: MenuItem[];
}

export interface SidebarSection {
  id: string;
  titleKey: string;
  menuItems: MenuItem[];
}