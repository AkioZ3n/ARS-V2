import { LucideIcon } from 'lucide-react';

/**
 * Represents a service item displayed in the Services section
 */
export interface ServiceItem {
  id: number;
  title: string;
  description: string;
  icon: LucideIcon;
}

/**
 * Represents an industry item displayed in the Industries section
 */
export interface IndustryItem {
  id: number;
  title: string;
  icon: LucideIcon;
}

/**
 * Represents a navigation menu item
 */
export interface NavItem {
  label: string;
  href: string;
}