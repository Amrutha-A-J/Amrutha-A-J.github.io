import data from '../../public/assets/files/json/resumeData.json';
import type { ResumeData } from '../types/types';

export const resumeData: ResumeData = data;
export const siteUrl = new URL(data.main.website).origin;
export const siteTitle = 'Amrutha Laxman | Full-Stack Developer in Moose Jaw';
export const siteDescription =
    'Amrutha Laxman (goes by Amy) is a full-stack software developer in Moose Jaw, Saskatchewan, building web applications with React, Next.js, TypeScript, Node.js, and PostgreSQL. Explore projects, experience, and writing from her independent practice, Pixelmoose.';
