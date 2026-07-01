import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Video,
  Image,
  Sparkles,
  Palette,
  BarChart3,
  Share2,
  Settings,
} from 'lucide-react';
import { ROUTES } from '../../config/routes';

const navigationItems = [
  { path: ROUTES.DASHBOARD, icon: LayoutDashboard, label: 'Dashboard' },
  { path: ROUTES.VIDEO_EDITOR, icon: Video, label: 'Video Studio' },
  { path: ROUTES.IMAGE_STUDIO, icon: Image, label: 'Image Studio' },
  { path: ROUTES.CAMPAIGN_GENERATOR, icon: Sparkles, label: 'Campaign Generator' },
  { path: ROUTES.BRAND_MANAGEMENT, icon: Palette, label: 'Brand Kit' },
  { path: ROUTES.ANALYTICS, icon: BarChart3, label: 'Analytics' },
  { path: ROUTES.DISTRIBUTION, icon: Share2, label: 'Distribution' },
  { path: ROUTES.SETTINGS, icon: Settings, label: 'Settings' },
];

export const Sidebar: React.FC = () => {
  return (
    <aside className="w-64 border-r bg-muted/10">
      <nav className="p-4 space-y-2">
        {navigationItems.map(({ path, icon: Icon, label }) => (
          <NavLink
            key={path}
            to={path}
            className={({ isActive }) =>
              `flex items-center space-x-3 px-4 py-2 rounded-lg transition-colors ${
                isActive
                  ? 'bg-primary text-primary-foreground'
                  : 'hover:bg-muted'
              }`
            }
          >
            <Icon className="w-5 h-5" />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};