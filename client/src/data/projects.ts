export interface Project {
  id: number;
  titulo: string;
  descricao: string;
  tecnologias: string[];
  link: string;
}

export const projetos: Project[] = [
  {
    id: 1,
    titulo: "E-commerce de Cosméticos",
    descricao: "Aplicativo de vendas focado em organização, usabilidade e experiência do usuário no ambiente digital.",
    tecnologias: ["HTML5", "CSS3", "JavaScript"],
    link: "#"
  },
  {
    id: 2,
    titulo: "Inovação na Educação",
    descricao: "Projeto conceitual de ferramentas tecnológicas para transformação do ambiente educacional.",
    tecnologias: ["IA", "Educação", "Inovação"],
    link: "#"
  },
  {
    id: 3,
    titulo: "Portfólio Profissional",
    descricao: "Primeira versão do portfólio pessoal desenvolvida com tecnologias web fundamentais.",
    tecnologias: ["HTML5", "CSS3", "JavaScript"],
    link: "#"
  }
];
