// Fix: Added missing React import to provide the namespace for ReactNode types
import React from 'react';

export type Category = 'All' | 'Python' | 'SQL' | 'Power BI / Excel' | 'SPSS' | 'R-Studio';

export interface Project {
  id: string;
  title: string;
  description: string;
  category: Category;
  tags: string[];
  githubUrl: string;
  demoUrl: string;
  image: string;
}

export interface TechItem {
  name: string;
  icon: React.ReactNode;
  color: string;
  description: string;
}