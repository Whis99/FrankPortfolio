
import React from 'react';
import circuit from '../assets/circuit.jpg';
import power from '../assets/power.jpg';
import automation from '../assets/automation.jpg';

const SpecialtyCard: React.FC<{ title: string; subtitle: string; icon: string }> = ({ title, subtitle, icon }) => (
  <div className="group glass p-8 rounded-2xl overflow-hidden hover:shadow-neon transition-all duration-500">
    <div className="mb-6 h-32 overflow-hidden rounded-xl border border-slate-700 bg-slate-800">
      <img 
        src={icon} 
        alt={title} 
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-125"
      />
    </div>
    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-neon transition-colors">{title}</h3>
    <p className="text-slate-400 text-sm italic">{subtitle}</p>
  </div>
);

const About: React.FC = () => {
  return (
    <div className="min-h-screen bg-dark py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          {/* Left: Text Content */}
          <div className="space-y-10">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-8 border-l-4 border-neon pl-6">
                About Me
              </h1>
              <div className="text-slate-300 text-lg leading-relaxed space-y-6 font-light">
                <p>
                  I am an ambitious and motivated student pursuing a Bachelor of Science in Electrical Engineering with a concentration in Electronics. With a strong foundation in mathematics, physics, and computer science, I am passionate about the intersection of hardware and software, aiming to build a career as an Embedded Systems Engineer.
                </p>
                <p>
                  My vision is to design and develop intelligent, efficient, and reliable systems that drive the next generation of technology — from consumer electronics to industrial automation and IoT devices. I combine my technical training with hands-on experience in database management, programming, and problem-solving, approaching engineering challenges from a multidisciplinary perspective.
                </p>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-neon mb-6 font-display">My Vision</h2>
              <div className="text-slate-300 text-lg leading-relaxed font-light">
                <p>
                  Committed to continuous learning and professional excellence, my goal is to establish a rewarding career as a System Embedded Engineer. I am eager to contribute my skills to innovative projects, collaborate with diverse teams, and grow as a leader in the engineering field.
                </p>
              </div>
            </div>
          </div>

          {/* Right: Illustrations */}
          <div className="grid grid-cols-1 gap-6">
            <SpecialtyCard 
              title="Circuit Design" 
              subtitle="Precision engineering" 
              icon={circuit}
            />
            <SpecialtyCard 
              title="Power Systems" 
              subtitle="Efficient energy solutions" 
              icon={power}
            />
            <SpecialtyCard 
              title="Automation" 
              subtitle="Smart control systems" 
              icon={automation}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
