import React from 'react';
import { Project, TechItem } from './types';
import { 
  Database, 
  Table, 
  BarChart3, 
  LineChart, 
  Code2, 
  FileSpreadsheet
} from 'lucide-react';

const GITHUB_BASE = "https://github.com/adebayo24353?tab=repositories";

export const TECH_STACK: TechItem[] = [
  {
    name: 'Python',
    icon: <Code2 className="w-8 h-8" />,
    color: 'bg-cyan-500',
    description: 'Pandas, NumPy, Scikit-Learn, Automation Scripts'
  },
  {
    name: 'SQL',
    icon: <Database className="w-8 h-8" />, 
    color: 'bg-purple-500',
    description: 'PostgreSQL, complex JOINs, CTEs, Window Functions'
  },
  {
    name: 'Power BI',
    icon: <BarChart3 className="w-8 h-8" />,
    color: 'bg-emerald-500',
    description: 'DAX, Power Query, Storytelling with Data'
  },
  {
    name: 'Excel',
    icon: <FileSpreadsheet className="w-8 h-8" />,
    color: 'bg-blue-500',
    description: 'Pivot Tables, VBA, Advanced Financial Modeling'
  },
  {
    name: 'R-Studio',
    icon: <LineChart className="w-8 h-8" />,
    color: 'bg-indigo-500',
    description: 'Statistical Computing, Tidyverse, ggplot2, Financial Econometrics'
  },
  {
    name: 'SPSS',
    icon: <Table className="w-8 h-8" />,
    color: 'bg-rose-500',
    description: 'Descriptive Statistics, Regression, Quantitative Data Analysis'
  }
];

export const PROJECTS: Project[] = [
  {
    id: 'bhcpf-monitoring',
    title: 'Abia State BHCPF Monitoring',
    description: 'An interactive real-time monitoring dashboard for the Basic Health Care Provision Fund, visualizing facility quality metrics across 17 LGAs.',
    category: 'Power BI / Excel',
    tags: ['Data Visualization', 'Monitoring', 'Public Health'],
    githubUrl: GITHUB_BASE,
    demoUrl: '#',
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '1',
    title: 'Supply Chain Automation',
    description: 'End-to-end Python script that automates inventory level forecasting and triggers email alerts based on demand spikes.',
    category: 'Python',
    tags: ['Python', 'Pandas', 'SMTP', 'Automation'],
    githubUrl: GITHUB_BASE,
    demoUrl: '#',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '2',
    title: 'E-commerce Revenue Optimization',
    description: 'Advanced SQL queries to analyze customer churn and lifetime value (CLV) across a database of 1M+ transactions.',
    category: 'SQL',
    tags: ['PostgreSQL', 'CTE', 'Data Analysis'],
    githubUrl: GITHUB_BASE,
    demoUrl: '#',
    image: 'https://images.unsplash.com/photo-1556742044-3c52d6e88c62?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '3',
    title: 'Global Sales Dashboard',
    description: 'A comprehensive Power BI report visualizing quarterly sales performance across 5 continents with drill-through capability.',
    category: 'Power BI / Excel',
    tags: ['Power BI', 'DAX', 'UX Design'],
    githubUrl: GITHUB_BASE,
    demoUrl: '#',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '4',
    title: 'Customer Segmentation ML',
    description: 'K-Means clustering algorithm implemented in Python to identify distinct customer personas for targeted marketing.',
    category: 'Python',
    tags: ['Python', 'Scikit-Learn', 'Matplotlib'],
    githubUrl: GITHUB_BASE,
    demoUrl: '#',
    image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&q=80&w=800'
  }
];