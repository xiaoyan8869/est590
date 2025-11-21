import React from 'react';
import * as Icons from 'lucide-react';
import { Module } from '../data/courseData';

interface ModuleCardProps {
  module: Module;
  onClick: () => void;
}

const ModuleCard: React.FC<ModuleCardProps> = ({ module, onClick }) => {
  // Dynamic icon rendering
  const IconComponent = (Icons as any)[module.icon] || Icons.Book;

  return (
    <div 
      onClick={onClick}
      className="bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden border border-slate-200 cursor-pointer group"
    >
      <div className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="p-3 bg-indigo-50 rounded-lg group-hover:bg-indigo-100 transition-colors">
            <IconComponent className="h-6 w-6 text-indigo-600" />
          </div>
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Module</span>
        </div>
        <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-indigo-600 transition-colors">
          {module.title}
        </h3>
        <p className="text-slate-600 text-sm line-clamp-2">
          {module.description}
        </p>
      </div>
      <div className="bg-slate-50 px-6 py-3 border-t border-slate-100">
        <span className="text-xs font-medium text-indigo-600 flex items-center gap-1">
          Review Topic <Icons.ArrowRight className="h-3 w-3" />
        </span>
      </div>
    </div>
  );
};

export default ModuleCard;