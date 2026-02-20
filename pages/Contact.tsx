
import React from 'react';
const resumePdf = new URL('../assets/Resume_Frank Edouard.pdf', import.meta.url).href;

const Contact: React.FC = () => {
  return (
    <div className="min-h-screen bg-dark py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="text-center mb-16">
          <h1 className="text-5xl font-bold text-white mb-6">Let's Connect</h1>
          <p className="text-slate-400 text-xl font-light">
            I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-12">
          {/* Email Info */}
          <div className="glass p-10 rounded-2xl flex flex-col items-center text-center group hover:border-neon transition-colors duration-500">
            <div className="w-16 h-16 bg-neon/10 rounded-full flex items-center justify-center mb-6 text-neon group-hover:scale-110 transition-transform">
              <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">Email Me</h3>
            <a 
              href="mailto:fpeterlee19@gmail.com" 
              className="text-neon text-xl hover:underline underline-offset-8 transition-all"
            >
              fpeterlee19@gmail.com
            </a>
          </div>

          {/* Resume Section */}
          <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
              <h2 className="text-2xl sm:text-3xl font-bold text-white">Professional Resume</h2>
              <a
                href={resumePdf}
                download="Resume_Frank_Edouard.pdf"
                className="inline-flex w-full sm:w-auto justify-center items-center gap-2 px-6 py-2 bg-neon text-dark font-bold rounded-lg hover:shadow-neon transition-all"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>
                Download PDF
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
