export interface Address {
    city: string;
    state: string;
}

export interface Social {
    name: string;
    url: string;
    className: string;
}

export interface Main {
    name: string;
    occupation: string;
    description: string;
    image: string;
    bio: string;
    bio_p: string;
    contactmessage: string;
    email: string;
    phone: string;
    address: Address;
    website: string;
    resumedownload: string;
    social: Social[];
    funFacts?: string[];
    principles?: { title: string; text: string }[];
}

export interface Education {
    school: string;
    degree: string;
    graduated: string;
    description: string;
}

export interface Work {
    company: string;
    title: string;
    years: string;
    description: string;
    story?: string;
    compact?: boolean;
    groups?: { title: string; bullets: string[] }[];
    bullets_site_hidden?: boolean;
    bullets?: string[];
}

export interface Skill {
    name: string;
    level: string;
    category: string;
}

export interface Volunteer {
    organization: string;
    role: string;
    year: string;
    description: string;
}

export interface Certification {
    name: string;
    year: string;
    description: string;
}

export interface Resume {
    skillmessage: string;
    education: Education[];
    work: Work[];
    skills: Skill[];
    volunteer: Volunteer[];
    certifications: Certification[];
}

export interface PortfolioProject {
    title: string;
    category: string;
    image: string;
    technologies: string;
    description?: string;
    credit?: string;
    storyUrl?: string;
    linkLabel?: string;
    images?: ProjectImage[];
    url: string;
}

export interface PortfolioData {
    projects: PortfolioProject[];
}

export interface ResumeData {
    main: Main;
    resume: Resume;
    portfolio: PortfolioData;
    blog: BlogData;
}

export interface ProjectImage {
    src: string;
    alt: string;
}

export interface BlogPost {
    title: string;
    url: string;
    date: string;
    readingTime: string;
    excerpt: string;
    image: string;
}

export interface BlogData {
    posts: BlogPost[];
}
