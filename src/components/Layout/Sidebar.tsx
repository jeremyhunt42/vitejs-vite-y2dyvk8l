import { NavLink } from 'react-router-dom';
import { Users, TrendingUp, ChartPie as PieChart, Activity, Settings, Building2, Target, ChartBar as BarChart3, Building } from 'lucide-react';
import { cn } from '../../lib/utils';

const navigation = [
  { name: 'Dashboard', href: '/', icon: BarChart3 },
  { name: 'Contacts', href: '/contacts', icon: Users },
  { name: 'Organizations', href: '/organizations', icon: Building },
  { name: 'Funds', href: '/funds', icon: Building2 },
  { name: 'Pipeline', href: '/pipeline', icon: Target },
  { name: 'Investments', href: '/investments', icon: TrendingUp },
  { name: 'Analytics', href: '/analytics', icon: PieChart },
  { name: 'Activities', href: '/activities', icon: Activity },
  { name: 'Settings', href: '/settings', icon: Settings },
];

export default function Sidebar() {
  return (
    <div className="flex flex-col w-64 bg-white border-r border-slate-200 shadow-sm">
      {/* Logo/Brand */}
      <div className="flex items-center h-16 px-6 border-b border-slate-200 bg-slate-25">
        <div className="flex items-center">
          <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center shadow-sm">
            <Building2 className="w-5 h-5 text-white" />
          </div>
          <span className="ml-3 text-xl font-bold text-slate-900 tracking-tight">AssetCRM</span>
          <span className="ml-3 text-xl font-bold text-slate-900 tracking-tight">400CRM</span>
        </div>
      </div>
      
      {/* Navigation */}
      <nav className="flex-1 px-3 py-6 space-y-1">
        {navigation.map((item) => (
          <NavLink
            key={item.name}
            to={item.href}
            className={({ isActive }) =>
              cn(
                'sidebar-item',
                isActive ? 'sidebar-item-active' : 'sidebar-item-inactive'
              )
            }
          >
            <item.icon className="w-5 h-5 mr-3 flex-shrink-0" />
            <span className="truncate">{item.name}</span>
          </NavLink>
        ))}
      </nav>
      
      {/* Footer */}
      <div className="p-4 border-t border-slate-200 bg-slate-25">
        <div className="text-xs text-slate-500 text-center">
          400CRM v2.0
        </div>
      </div>
    </div>
  );
}