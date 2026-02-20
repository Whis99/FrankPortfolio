
import React from 'react';
import { PROJECTS, SKILLS } from '../constants';
import ProjectCard from '../components/ProjectCard';

const Work: React.FC = () => {
  return (
    <div className="min-h-screen bg-dark py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="mb-20">
          <h1 className="text-5xl font-bold text-white mb-4">My Work</h1>
          <p className="text-slate-400 text-xl max-w-2xl font-light">
            A comprehensive look at my engineering journey, from hardware prototypes to cloud-integrated solutions.
          </p>
        </header>

        {/* Projects Grid */}
        <section className="mb-32">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PROJECTS.map(project => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </section>

        {/* Skills Section */}
        <section className="glass rounded-3xl p-10 lg:p-16 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
            <svg width="200" height="200" viewBox="0 0 100 100" fill="currentColor">
              <path d="M50 0 L100 50 L50 100 L0 50 Z" />
            </svg>
          </div>
          
          <h2 className="text-3xl font-bold text-white mb-10 flex items-center">
            <span className="w-8 h-1 bg-neon mr-4"></span>
            Technical Arsenal
          </h2>
          
          <div className="flex flex-wrap gap-4">
            {SKILLS.map((skill) => (
              <div 
                key={skill}
                className="px-5 py-2.5 bg-slate-800/50 border border-slate-700 rounded-full text-slate-300 text-sm font-medium hover:border-neon hover:text-neon transition-all duration-300 cursor-default"
              >
                {skill}
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Work;
