import React from 'react';
import { TECH_STACK } from '../constants';

const TechStack: React.FC = () => {
  return (
    <section id="stack" className="py-20 px-6 bg-white border-y border-zinc-100">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 space-y-4 reveal">
          <h2 className="text-3xl md:text-5xl font-bold font-display tracking-tight text-zinc-900">
            Core Tech Stack
          </h2>
          <p className="text-zinc-500 max-w-2xl mx-auto">
            My toolkit is built on high-performance languages and statistical visualization platforms 
            designed to deliver precision and actionable insights at scale.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {TECH_STACK.map((tech, index) => (
            <div 
              key={tech.name}
              className="group p-8 bg-zinc-50 rounded-3xl border border-transparent hover:border-zinc-200 hover:bg-white transition-all duration-300 hover:shadow-xl hover:-translate-y-2 reveal"
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className={`w-16 h-16 ${tech.color} rounded-2xl flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                {tech.icon}
              </div>
              <h3 className="text-xl font-bold text-zinc-900 mb-2">{tech.name}</h3>
              <p className="text-zinc-500 text-sm leading-relaxed">
                {tech.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;