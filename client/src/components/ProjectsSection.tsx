/**
 * ProjectsSection Component
 * Design: Section that renders projects dynamically from array
 * - Grid layout with responsive columns
 * - Renders ProjectCard for each project
 */

import { projetos } from '@/data/projects';
import ProjectCard from './ProjectCard';

export default function ProjectsSection() {
  return (
    <section id="projetos" className="max-w-6xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold text-center text-slate-800 mb-2">
        Meus Projetos
      </h1>
      <div className="w-12 h-1 bg-blue-500 mx-auto mb-12"></div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projetos.map((projeto) => (
          <ProjectCard key={projeto.id} project={projeto} />
        ))}
      </div>
    </section>
  );
}
