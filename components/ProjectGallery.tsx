import React, { useState } from 'react';
import { PROJECTS } from '../constants';
import { Category } from '../types';
import { ExternalLink, Github } from 'lucide-react';

const ProjectGallery: React.FC = () => {
  const [filter, setFilter] = useState<Category>('All');

  const categories: Category[] = ['All', 'Python', 'SQL', 'Power BI / Excel', 'R-Studio', 'SPSS'];

  const filteredProjects = PROJECTS.filter(p => 
    filter === 'All' ? true : p.category === filter
  );

  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="space-y-4">
            <h2 className="text-3xl md:text-5xl font-bold font-display tracking-tight text-zinc-900">
              Selected Projects
            </h2>
            <p className="text-zinc-500 max-w-xl">
              Showcasing my expertise in data collection, data analysis, data manipulation, storage optimization, and visual storytelling.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 p-1.5 bg-zinc-100 rounded-2xl">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-5 py-2 text-sm font-semibold rounded-xl transition-all ${
                  filter === cat 
                    ? 'bg-white text-cyan-600 shadow-sm' 
                    : 'text-zinc-500 hover:text-zinc-900'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div 
              key={project.id}
              className="group bg-white rounded-[2.5rem] border border-zinc-100 overflow-hidden hover:shadow-2xl transition-all duration-500"
            >
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-8">
                  <div className="flex gap-3">
                    <a 
                      href={project.githubUrl}
                      className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-zinc-900 hover:bg-cyan-500 hover:text-white transition-all transform hover:scale-110"
                    >
                      <Github className="w-5 h-5" />
                    </a>
                    <a 
                      href={project.demoUrl}
                      className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-zinc-900 hover:bg-purple-500 hover:text-white transition-all transform hover:scale-110"
                    >
                      <ExternalLink className="w-5 h-5" />
                    </a>
                  </div>
                </div>
                <div className="absolute top-6 left-6 px-4 py-1.5 bg-white/90 backdrop-blur text-[10px] font-black uppercase tracking-widest text-zinc-900 rounded-full shadow-sm">
                  {project.category}
                </div>
              </div>

              <div className="p-8 space-y-6">
                <div>
                  <h3 className="text-2xl font-bold text-zinc-900 mb-3 group-hover:text-cyan-600 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-zinc-500 text-sm leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map(tag => (
                    <span 
                      key={tag}
                      className="px-3 py-1 bg-zinc-50 text-zinc-600 text-[11px] font-bold rounded-lg border border-zinc-100"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>

                <div className="pt-4 flex gap-4 border-t border-zinc-50">
                   <a 
                    href={project.githubUrl}
                    className="flex-1 px-4 py-3 bg-zinc-900 text-white text-xs font-bold rounded-xl hover:bg-zinc-800 transition-colors text-center"
                   >
                      View Source
                   </a>
                   <a 
                    href={project.demoUrl}
                    className="flex-1 px-4 py-3 bg-white border border-zinc-200 text-zinc-900 text-xs font-bold rounded-xl hover:bg-zinc-50 transition-colors text-center"
                   >
                      Live Report
                   </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectGallery;