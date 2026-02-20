
export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  category: string;
  tags: string[];
}

export interface Skill {
  name: string;
  category: 'technical' | 'soft' | 'tool';
}
