
import React from 'react';
import { Link } from 'react-router-dom';
import { PROJECTS } from '../constants';
import ProjectCard from '../components/ProjectCard';
import Profile from '../assets/Frank.jpg';

const Home: React.FC = () => {
  const featuredProjects = PROJECTS.slice(0, 3);

  return (
    <div className="min-h-screen bg-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-20">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 mb-20">
          
          {/* Left Part: Introduction */}
          <div className="lg:w-1/2 text-left space-y-6">
            <h2 className="text-neon font-display text-lg font-bold uppercase tracking-[0.2em] neon-text">
              Electrical & Electronic Engineer
            </h2>
            <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight">
              Frank Edouard <br />
              <span className="text-neon opacity-90">Peterlee</span>
            </h1>
            <p className="text-xl text-slate-400 font-light leading-relaxed max-w-xl">
              Systems Embedded Engineer Candidate || Marketing Coordinator || Website Designer
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <Link 
                to="/contact" 
                className="px-8 py-3 bg-neon text-dark font-bold rounded-lg shadow-neon hover:shadow-neon-strong transition-all duration-300 hover:scale-105"
              >
                Get in touch
              </Link>
              <Link 
                to="/contact" 
                className="px-8 py-3 bg-transparent text-neon border border-neon font-bold rounded-lg hover:bg-neon/10 transition-all duration-300"
              >
                Download Resume
              </Link>
            </div>
          </div>

          {/* Right Part: Profile & Visual */}
          <div className="lg:w-1/2 flex flex-col items-center">
            <div className="relative">
              {/* Animation Background */}
              <div className="absolute inset-0 bg-neon/20 rounded-full blur-[80px] animate-pulse"></div>
              <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full p-2 border-2 border-neon shadow-neon animate-spin-slow overflow-hidden">
                <img 
                  src={Profile}
                  alt="Frank Edouard Peterlee" 
                  className="w-full h-full object-cover rounded-full rotate-none"
                  style={{ animation: 'counter-spin 20s linear infinite' }}
                />
              </div>
              <style>{`
                @keyframes spin-slow {
                  from { transform: rotate(0deg); }
                  to { transform: rotate(360deg); }
                }
                @keyframes counter-spin {
                  from { transform: rotate(360deg); }
                  to { transform: rotate(0deg); }
                }
                .animate-spin-slow {
                  animation: spin-slow 20s linear infinite;
                }
              `}</style>
            </div>
          </div>
        </div>

        {/* Featured Projects Section */}
        <div className="space-y-12">
          <div className="flex justify-between items-end">
            <h2 className="text-3xl font-bold text-white">Featured Projects</h2>
            <Link 
              to="/work" 
              className="text-neon border-b border-transparent hover:border-neon transition-all"
            >
              View more →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProjects.map(project => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
