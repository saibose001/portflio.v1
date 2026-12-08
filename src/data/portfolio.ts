export interface NavItem {
  id: string;
  label: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  subtitle?: string;
  description: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
}

export interface TechCategory {
  id: string;
  label: string;
  items: {
    name: string;
    iconKey:
      | 'python'
      | 'java'
      | 'javascript'
      | 'html'
      | 'css3'
      | 'react'
      | 'mysql'
      | 'oraclesql';
  }[];
}

export interface InternshipItem {
  id: string;
  number: string;
  position: string;
  organization: string;
  startDate: string;
  endDate: string;
  /** Add actual internship responsibilities here later. */
  description: string;
}

export interface EducationItem {
  degree: string;
  department: string;
  college: string;
  completionYear: string;
  cgpa: string;
}

export interface AchievementItem {
  id: string;
  number: string;
  title: string;
  organization: string;
  category: string;
}

export interface ConnectLink {
  id: string;
  label: string;
  handle: string;
  href: string;
  external: boolean;
  icon: 'github' | 'linkedin' | 'mail';
}

export const portfolioData = {
  navigation: [
    { id: 'about', label: 'ABOUT' },
    { id: 'projects', label: 'PROJECTS' },
    { id: 'stack', label: 'STACK' },
    { id: 'experience', label: 'EXPERIENCE' },
    { id: 'education', label: 'EDUCATION' },
    { id: 'achievements', label: 'ACHIEVEMENTS' },
    { id: 'resume', label: 'RESUME' },
    { id: 'contact', label: 'CONTACT' },
  ] satisfies NavItem[],

  personal: {
    brand: 'SAI BOSE',
    fullName: 'SAI BOSE MUDARAKOLA',
    displayName: 'Sai Bose Mudarakola',
    role: 'FULL STACK DEVELOPER',
    displayRole: 'Full Stack Developer',
    location: 'Hyderabad, India',
    headline: 'Turning ideas into thoughtful digital experiences.',
    introduction:
      "I'm Sai Bose Mudarakola, a Computer Science and Engineering graduate from VKR VNB College of Engineering. I'm interested in building practical software solutions and exploring modern web technologies.",
    /**
     * Place your actual photograph inside `public/images/profile.jpg`
     * or update this path to match your filename.
     */
    profileImagePath: 'public/images/profile2.jpg',
    profileImageAlt: 'Portrait of Sai Bose Mudarakola',
  },

  projects: [
    {
      id: 'ai-timetable-generator',
      number: '01',
      title: 'AI-Based Timetable Generator',
      description: 'AI-Based Time Table Generator is an intelligent academic scheduling system designed to automate the timetable creation process for schools, colleges, and universities using Artificial Intelligence techniques.',
      technologies: ["Artificial intelligence(AI),Constraint Satisfaction Problem(CSP),Genetic Algorithm,Heuristic Optimization,"],
      /**
       * Place your project screenshot inside `public/images/timetable-generator.png`
       * or update this path to match your screenshot filename.
       */

      githubUrl: '',
      liveUrl: '',
    },
  ] satisfies ProjectItem[],

  techStack: [
    {
      id: 'programming',
      label: 'PROGRAMMING',
      items: [
        { name: 'Python', iconKey: 'python' },
        { name: 'Java', iconKey: 'java' },
        { name: 'JavaScript', iconKey: 'javascript' },
      ],
    },
    {
      id: 'frontend',
      label: 'FRONTEND',
      items: [
        { name: 'HTML', iconKey: 'html' },
        { name: 'CSS3', iconKey: 'css3' },
        { name: 'React', iconKey: 'react' },
      ],
    },
    {
      id: 'database',
      label: 'DATABASE',
      items: [
        { name: 'MySQL', iconKey: 'mysql' },
        { name: 'Oracle SQL', iconKey: 'oraclesql' },
      ],
    },
  ] satisfies TechCategory[],

  experience: [
    {
      id: 'excelr-cybersecurity',
      number: '01',
      position: 'Cybersecurity Intern',
      organization: 'ExcelR Technologies',
      startDate: '03 June 2024',
      endDate: '13 July 2024',
      description: 'Cybersecurity Internship Description:Completed a short-term internship in Cybersecurity at ExcelR Technologies, gaining practical knowledge of cybersecurity fundamentals, network security, threat detection, vulnerability assessment, data protection, and security best practices. Developed an understanding of identifying potential cyber threats and protecting systems and digital information from security risks.',
    },
    {
      id: 'chip-iot',
      number: '02',
      position: 'IoT Intern',
      organization: 'CHIP Electronics Training Institute',
      startDate: '01 December 2025',
      endDate: '11 April 2026',
      description: '"Completed a 4-month IoT internship at CHIP Electronics Training Institute, gaining practical knowledge of IoT fundamentals, sensor integration, microcontrollers, embedded systems, wireless communication, and real-time data monitoring."',
    },
  ] satisfies InternshipItem[],

  education: {
    degree: 'B.Tech',
    department: 'Computer Science and Engineering',
    college: 'VKR VNB College of Engineering',
    completionYear: '2026',
    cgpa: '7.66/10',
  } satisfies EducationItem,

  achievements: [
    {
      id: 'bist-fullstack-java',
      number: '01',
      title: 'Full Stack Java Development',
      organization: 'BIST Technologies',
      category: 'Certification',
    },
    {
      id: 'excelr-cybersecurity-cert',
      number: '02',
      title: 'Cybersecurity',
      organization: 'ExcelR Technologies',
      category: 'Certification',
    },
    {
      id: 'nptel-cloud-computing',
      number: '03',
      title: 'Cloud Computing',
      organization: 'NPTEL',
      category: 'Certification',
    },
    {
      id: 'group-dance-first-prize',
      number: '04',
      title: 'First Prize — Group Dance',
      organization: 'VKR VNB & AGK College of Engineering Fest',
      category: 'Achievement',
    },
  ] satisfies AchievementItem[],

  resume: {
    filePath: '/resume.pdf',
    expectedPublicPath: 'public/resume.pdf',
    downloadFileName: 'Sai_Bose_Mudarakola_Resume.pdf',
    ownerName: 'Sai Bose Mudarakola',
    ownerTitle: 'Full Stack Developer',
  },

  connect: {
    headline: "Let's build something meaningful.",
    supportingText:
      'Interested in connecting, collaborating, or discussing opportunities? Feel free to reach out.',
    links: [
      {
        id: 'github',
        label: 'GitHub',
        handle: 'github.com/saibose001',
        href: 'https://github.com/saibose001',
        external: true,
        icon: 'github',
      },
      {
        id: 'linkedin',
        label: 'LinkedIn',
        handle: 'mudarakola-sai-bose',
        href: 'https://www.linkedin.com/in/mudarakola-sai-bose-3478b3372/',
        external: true,
        icon: 'linkedin',
      },
      {
        id: 'email',
        label: 'Email',
        handle: 'mudarakolasaibose@gmail.com',
        href: 'mailto:mudarakolasaibose@gmail.com',
        external: false,
        icon: 'mail',
      },
    ] satisfies ConnectLink[],
  },
};
