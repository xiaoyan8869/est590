import React from 'react';
import { courseData, Module } from '../data/courseData';
import ModuleCard from '../components/ModuleCard';

interface HomeProps {
  onModuleSelect: (moduleId: string) => void;
}

const Home: React.FC<HomeProps> = ({ onModuleSelect }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-extrabold text-slate-900 sm:text-5xl sm:tracking-tight lg:text-6xl">
          Review <span className="text-indigo-600">Research Methods</span>
        </h1>
        <p className="mt-5 max-w-xl mx-auto text-xl text-slate-500">
          Your comprehensive guide to EST 590. Explore modules, review theories, and prepare for your final project.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {courseData.map((module) => (
          <ModuleCard 
            key={module.id} 
            module={module} 
            onClick={() => onModuleSelect(module.id)} 
          />
        ))}
      </div>
    </div>
  );
};

export default Home;