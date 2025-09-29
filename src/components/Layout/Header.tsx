import { Bell, Search, User, Settings, Circle as HelpCircle } from 'lucide-react';

export default function Header() {
  return (
    <header className="bg-white border-b border-slate-200 h-16 shadow-sm sticky top-0 z-40">
      <div className="flex items-center justify-between h-full px-6">
        {/* Search */}
        <div className="flex items-center flex-1 max-w-2xl">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search contacts, funds, activities..."
              className="w-full pl-10 pr-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-brand-500 text-sm bg-slate-50 hover:bg-white transition-all duration-200 placeholder-slate-400"
            />
          </div>
        </div>
        
        {/* Right side actions */}
        <div className="flex items-center space-x-2 ml-6">
          <button className="p-2.5 text-slate-500 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-all duration-200">
            <HelpCircle className="w-5 h-5" />
          </button>
          
          <button className="p-2.5 text-slate-500 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-all duration-200">
            <Settings className="w-5 h-5" />
          </button>
          
          <button className="p-2.5 text-slate-500 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-all duration-200 relative">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-error-500 rounded-full"></span>
          </button>
          
          {/* User Profile */}
          <div className="flex items-center space-x-3 ml-4 pl-4 border-l border-slate-200">
            <div className="w-8 h-8 bg-brand-600 rounded-full flex items-center justify-center shadow-sm">
              <User className="w-4 h-4 text-white" />
            </div>
            <div className="text-sm hidden md:block">
              <div className="font-semibold text-slate-900">John Doe</div>
              <div className="text-slate-500">Portfolio Manager</div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}