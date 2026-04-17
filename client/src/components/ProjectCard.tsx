/**
 * ProjectCard Component
 * Design: Individual project card with hover effects
 * - Title and description
 * - Technology tags
 * - Animated button with SVG border effect
 */

import { Project } from '@/data/projects';

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
      <div className="p-6">
        <h3 className="text-xl font-bold text-slate-800 mb-2">
          {project.titulo}
        </h3>
        <p className="text-gray-600 text-sm mb-4">
          {project.descricao}
        </p>
        <p className="text-sm font-semibold text-slate-700 mb-4">
          <strong>Tecnologias:</strong> {project.tecnologias.join(', ')}
        </p>
        <div className="flex justify-center mt-4">
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="relative inline-block px-6 py-2 text-slate-800 font-medium text-center uppercase text-sm group"
          >
            <svg
              className="absolute inset-0 w-full h-full"
              viewBox="0 0 160 45"
              preserveAspectRatio="none"
            >
              <rect
                x="0"
                y="0"
                width="100%"
                height="100%"
                fill="none"
                stroke="#3498db"
                strokeWidth="2"
                className="group-hover:stroke-width-[5px] transition-all duration-300"
                style={{
                  strokeDasharray: '422, 0',
                  transition: 'stroke-dasharray 0.35s linear'
                }}
              />
            </svg>
            <span className="relative z-10 group-hover:text-blue-500 transition-colors duration-300">
              Ver Projeto
            </span>
          </a>
        </div>
      </div>
    </div>
  );
}
