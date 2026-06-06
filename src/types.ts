export type TabType = 'article' | 'map' | 'clusters' | 'quiz' | 'guide' | 'further_education';

export interface Pathway {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  suitableFor: string;
  icon: string;
}

export interface SubDepartment {
  name: string;
  learningGoal: string;
  certs: string[];
}

export interface Cluster {
  id: string;
  name: string;
  description: string;
  departments: string[];
  icon: string;
  industries: string;
  aptitudeTraits: string[];
  academicTraits: string;
  experienceTraits: string[];
  relatedSubjects: string;
  subDepartments: SubDepartment[];
  furtherEducation: string;
}

export interface QuizQuestion {
  id: string;
  text: string;
  options: {
    text: string;
    points: {
      general: number;
      vocational: number;
      comprehensive: number;
      fiveYear: number;
    };
  }[];
}
