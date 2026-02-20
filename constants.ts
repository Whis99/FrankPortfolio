
import { Project } from './types';
import workshopImage from './assets/workshop.jpg';
import webManager from './assets/website_man.jpg';
import databaseAdmin from './assets/database_admin.jpg';
import security from './assets/security.jpg';
import intern from './assets/intern.jpg';
import maths from './assets/maths.jpg';
import computer from './assets/computer.jpg';
import marketing from './assets/marketing.jpg';
import platform from './assets/platform.jpg';
import webDev from './assets/web_dev.jpg';
import mathsTeach from './assets/maths_teach.jpg';

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Coordinator at the Young Haitian Authors Workshop',
    description: 'Delmas, Ouest, Haiti | March 2018 - August 2018',
    image: workshopImage,
    category: 'Education',
    tags: ['Coordination', 'Workshop', 'Leadership']
  },
  {
    id: '2',
    title: 'Website Manager at the PEET',
    description: 'Tabarre, Ouest, Haiti | January 2020 - May 2022',
    image: webManager,
    category: 'Web',
    tags: ['Website Management', 'Content', 'Operations']
  },
  {
    id: '3',
    title: 'Database Administrator at The PEET',
    description: 'Tabarre, Ouest, Haiti | January 2020 - May 2022',
    image: databaseAdmin,
    category: 'Database',
    tags: ['Database Admin', 'Data Integrity', 'Maintenance']
  },
  {
    id: '4',
    title: 'Intern at SAP Cybersecurity',
    description: 'Remote, USA | March 2022 - March 2022',
    image: security,
    category: 'Cybersecurity',
    tags: ['Internship', 'Security', 'SAP']
  },
  {
    id: '5',
    title: 'Intern at MASTERCAD NY CEO JOBS COUNCIL',
    description: 'New York, USA | March 2022 - March 2022',
    image: intern,
    category: 'Internship',
    tags: ['Operations', 'Professional Experience', 'Teamwork']
  },
  {
    id: '6',
    title: 'Mathematics Teacher',
    description: 'Tabarre, Haiti | March 2020 - April 2023',
    image: maths,
    category: 'Teaching',
    tags: ['Mathematics', 'Instruction', 'Mentoring']
  },
  {
    id: '7',
    title: 'Computer Science Teacher',
    description: 'Tabarre, Haiti | March 2020 - April 2023',
    image: computer,
    category: 'Teaching',
    tags: ['Computer Science', 'Curriculum', 'Education']
  },
  {
    id: '8',
    title: 'Marketing Coordinator at The Mosaic Group',
    description: 'West Palm, Florida | January 2024 - April 2024',
    image: marketing,
    category: 'Marketing',
    tags: ['Marketing', 'Coordination', 'Campaigns']
  },
  {
    id: '9',
    title: 'Web Development Team Lead (Platform Project)',
    description: 'University of Geneva, Switzerland | April 2024 - January 2025',
    image: platform,
    category: 'Leadership',
    tags: ['Web Development', 'Team Lead', 'Platform']
  },
  {
    id: '10',
    title: 'Website Development & Marketing Tech Coord. at The Mosaic Group',
    description: 'WPB, Florida | April 2024 - Current',
    image: webDev,
    category: 'Web & Marketing',
    tags: ['Website Development', 'Marketing Tech', 'Coordination']
  },
  {
    id: '11',
    title: 'Math Tutor at Palm Beach State College',
    description: 'WPB, Florida | August 2025 - Current',
    image: mathsTeach,
    category: 'Tutoring',
    tags: ['Math', 'Tutoring', 'Student Support']
  }
];

export const SKILLS = [
  'Electronic Engineering',
  'Digital Marketing',
  'Websites Development',
  'Microsoft Office Suite',
  'French, Creole, Spanish',
  'Programming',
  'IT & Cybersecurity',
  'Information Management',
  'Team Collaboration',
  'Problem Solving',
  'Communication Skills',
  'Training & Teaching Skills'
];
