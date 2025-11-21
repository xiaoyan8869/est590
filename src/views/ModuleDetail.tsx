
import React from 'react';
import { ArrowLeft, BookOpen } from 'lucide-react';
import { Module } from '../data/courseData';
import QuizCard from '../components/QuizCard';

interface ModuleDetailProps {
  module: Module;
  onBack: () => void;
}

const ModuleDetail: React.FC<ModuleDetailProps> = ({ module, onBack }) => {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
      <button 
        onClick={onBack}
        className="flex items-center text-slate-500 hover:text-indigo-600 mb-6 transition-colors group"
      >
        <ArrowLeft className="h-4 w-4 mr-1 group-hover:-translate-x-1 transition-transform" /> 
        Back to Dashboard
      </button>

      {/* Content Container */}
      <div className="space-y-8">
        
        {/* Header Section with Image */}
        <div className="bg-white rounded-2xl shadow-md border border-slate-200 overflow-hidden">
          <div className="relative h-64 md:h-80 w-full">
            {/* Background Image */}
            <img 
              src={module.image} 
              alt={module.title} 
              className="w-full h-full object-cover"
            />
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent" />
            
            {/* Text Content */}
            <div className="absolute bottom-0 left-0 p-8 w-full">
              <div className="flex items-center gap-2 text-indigo-300 mb-2 font-semibold tracking-wide uppercase text-sm">
                <BookOpen className="h-5 w-5" />
                <span>Module Detail</span>
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-white mb-2 shadow-sm">{module.title}</h1>
              <p className="text-slate-200 text-lg md:text-xl max-w-2xl">{module.description}</p>
            </div>
          </div>

          {/* Module Topics */}
          <div className="p-8 space-y-12">
            {module.topics.map((topic, index) => (
              <div key={index} className="relative pl-8 border-l-2 border-indigo-100">
                <div className="absolute -left-[9px] top-0 bg-white p-1">
                  <div className="h-3 w-3 rounded-full bg-indigo-600" />
                </div>
                <h2 className="text-2xl font-bold text-slate-900 mb-6">{topic.title}</h2>
                <ul className="space-y-4">
                  {topic.content.map((item, i) => {
                      // Markdown-like bold parser
                      const parts = item.split(/(\*\*.*?\*\*)/g);
                      return (
                          <li key={i} className="text-slate-600 text-lg leading-relaxed flex items-start group">
                              <span className="mr-3 text-indigo-400 mt-1.5 h-2 w-2 rounded-full bg-indigo-400 shrink-0 group-hover:bg-indigo-600 transition-colors" />
                              <span>
                                  {parts.map((part, j) => {
                                      if (part.startsWith('**') && part.endsWith('**')) {
                                          return <strong key={j} className="text-slate-900 font-semibold">{part.slice(2, -2)}</strong>;
                                      }
                                      return part;
                                  })}
                              </span>
                          </li>
                      );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Quiz Section */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2">
            <span className="bg-indigo-600 h-8 w-1 rounded-full"></span>
            Review & Practice
          </h2>
          <QuizCard questions={module.quiz} />
        </div>

      </div>
    </div>
  );
};

export default ModuleDetail;