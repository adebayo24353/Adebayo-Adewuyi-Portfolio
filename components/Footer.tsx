import React from 'react';
import { Mail, Github, Linkedin, ArrowUp } from 'lucide-react';

const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const contactEmail = "adewuyiadebayo01@yahoo.com";
  const githubUrl = "https://github.com/adebayo24353?tab=repositories";

  return (
    <footer id="contact" className="bg-green-50 text-zinc-900 pt-24 pb-12 px-6 border-t border-green-100">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 mb-24">
          <div className="space-y-8">
            <h2 className="text-4xl md:text-6xl font-bold font-display tracking-tight leading-tight">
              Ready to <span className="text-green-600">analyze & visualize</span> your next big project?
            </h2>
            <p className="text-green-800/70 text-lg max-w-md">
              Available for freelance opportunities and full-time data positions. Let's make your data talk.
            </p>
            <div className="flex gap-4">
              <a href={`mailto:${contactEmail}`} className="group flex items-center gap-3 px-6 py-4 bg-white/50 border border-green-200 rounded-2xl hover:border-green-500 hover:shadow-lg transition-all">
                <div className="w-10 h-10 bg-green-500/10 rounded-xl flex items-center justify-center text-green-600">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs text-green-700/60 block font-bold uppercase tracking-tighter">Email Me</span>
                  <span className="font-medium">{contactEmail}</span>
                </div>
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8">
            <div className="space-y-6">
              <h3 className="text-sm font-bold text-green-800/50 uppercase tracking-widest">Connect</h3>
              <ul className="space-y-4">
                <li>
                  <a 
                    href="https://www.linkedin.com/in/adebayoadewuyi/" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="text-lg text-green-900 hover:text-green-600 transition-colors flex items-center gap-2"
                  >
                    <Linkedin className="w-5 h-5" /> LinkedIn
                  </a>
                </li>
                <li>
                  <a 
                    href={githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-lg text-green-900 hover:text-green-600 transition-colors flex items-center gap-2"
                  >
                    <Github className="w-5 h-5" /> GitHub
                  </a>
                </li>
              </ul>
            </div>
            <div className="space-y-6">
              <h3 className="text-sm font-bold text-green-800/50 uppercase tracking-widest">Navigation</h3>
              <ul className="space-y-4">
                <li><a href="#home" className="text-lg text-green-800/70 hover:text-green-900 transition-colors">Hero</a></li>
                <li><a href="#stack" className="text-lg text-green-800/70 hover:text-green-900 transition-colors">Stack</a></li>
                <li><a href="#projects" className="text-lg text-green-800/70 hover:text-green-900 transition-colors">Projects</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-green-200/50 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
             <div className="w-8 h-8 bg-green-500 rounded-lg shadow-sm"></div>
             <span className="font-bold text-xl tracking-tighter text-zinc-900">Adebayo Adewuyi</span>
          </div>
          
          <div className="flex-1 hidden md:block"></div>

          <button 
            onClick={scrollToTop}
            className="w-12 h-12 bg-green-600 text-white rounded-full flex items-center justify-center hover:bg-green-700 transition-all group shadow-md"
          >
            <ArrowUp className="w-5 h-5 group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;