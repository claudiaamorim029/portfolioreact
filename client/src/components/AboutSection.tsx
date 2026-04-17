/**
 * AboutSection Component
 * Design: About section with photo and description
 * - Flex layout with image on left, content on right
 * - Responsive: stacks on mobile
 */

export default function AboutSection() {
  return (
    <section id="sobre" className="max-w-6xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold text-center text-slate-800 mb-2">
        Sobre Mim
      </h1>
      <div className="w-12 h-1 bg-blue-500 mx-auto mb-12"></div>
      
      <div className="flex flex-col md:flex-row gap-8 items-center bg-white p-8 rounded-lg shadow-md">
        <div className="flex-shrink-0 w-full md:w-80">
          <img
            src="https://via.placeholder.com/300x300?text=Claudia+Amorim"
            alt="Foto de Claudia Amorim"
            className="w-full rounded-lg shadow-lg object-cover aspect-square"
          />
        </div>
        
        <div className="flex-1">
          <p className="text-gray-700 mb-4 leading-relaxed">
            Sou graduanda do curso Tecnólogo em Sistemas para Internet, apaixonada por tecnologia e entusiasta da Inteligência Artificial. Tenho interesse em utilizar soluções tecnológicas como ferramentas de inovação e transformação, especialmente voltadas para a área da educação.
          </p>
          <p className="text-gray-700 mb-4 leading-relaxed">
            Busco constantemente aplicar os conhecimentos adquiridos durante minha formação no desenvolvimento de projetos que integrem tecnologia, aprendizagem e inovação digital.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Atualmente, desenvolvo um projeto em andamento voltado à criação de um Aplicativo de E-commerce para vendas de cosméticos, com foco em organização, usabilidade e experiência do usuário no ambiente digital.
          </p>
        </div>
      </div>
    </section>
  );
}
