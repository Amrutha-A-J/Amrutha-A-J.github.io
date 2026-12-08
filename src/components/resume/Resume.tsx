'use client';

import React from 'react';
import './Resume.css';
import { Resume as ResumeContent, Skill } from '../../types/types';
import Icon from '../icons/Icon';
import useInView from '../../hooks/useInView';

interface ResumeProps {
    data: ResumeContent;
}

const RevealGroup: React.FC<{ className: string; children: React.ReactNode }> = ({ className, children }) => {
    const { ref, inView } = useInView<HTMLDivElement>();
    return (
        <div ref={ref} className={`${className} reveal-stagger${inView ? ' is-visible' : ''}`}>
            {children}
        </div>
    );
};

const CATEGORY_ORDER = ['Language', 'Library', 'Framework', 'Database', 'Cloud', 'Tool'];
const CATEGORY_LABEL: Record<string, string> = {
    Language: 'Languages',
    Library: 'Libraries',
    Framework: 'Frameworks',
    Database: 'Databases',
    Cloud: 'Cloud',
    Tool: 'Tools & services',
};

const SkillsGrid: React.FC<{ skills: Skill[] }> = ({ skills }) => {
    const { ref, inView } = useInView<HTMLDivElement>();
    const groups = CATEGORY_ORDER.map((category) => ({
        category,
        items: skills.filter((skill) => skill.category === category),
    })).filter((group) => group.items.length > 0);
    return (
        <div ref={ref} className={`skills-groups reveal-stagger${inView ? ' is-visible' : ''}`}>
            {groups.map(({ category, items }) => (
                <div key={category} className="skill-group">
                    <h4 className="skill-group-title">{CATEGORY_LABEL[category] ?? category}</h4>
                    <ul className="skill-chips">
                        {items.map((skill) => (
                            <li
                                key={skill.name}
                                className={`skill-chip${parseInt(skill.level, 10) >= 7 ? ' is-strong' : ''}`}
                            >
                                {skill.name}
                            </li>
                        ))}
                    </ul>
                </div>
            ))}
            <p className="skill-legend">
                <span className="skill-chip is-strong">Highlighted</span> are the tools I reach for most.
            </p>
        </div>
    );
};

const Resume: React.FC<ResumeProps> = ({ data }) => {
    const { ref: headRef, inView: headInView } = useInView<HTMLDivElement>();

    if (!data) return null;

    const { education, work, skills, volunteer, certifications, skillmessage } = data;

    return (
        <section id="resume">
            <div className="section-container">
                <div ref={headRef} className={`section-head reveal${headInView ? ' is-visible' : ''}`}>
                    <span className="section-kicker">02 / Experience</span>
                    <h2 className="section-title">
                        My journey <span>so far</span>
                    </h2>
                </div>

                <div className="resume-block">
                    <h3 className="block-title">
                        <Icon name="briefcase" />
                        Work Experience
                    </h3>
                    <RevealGroup className="timeline">
                        {work.filter((job) => !job.compact).map((job) => (
                            <div key={job.company} className="timeline-item">
                                <span className="timeline-dot" />
                                <div className="timeline-content glass-card">
                                    <span className="timeline-date">{job.years}</span>
                                    <h4>{job.title}</h4>
                                    <p className="timeline-org">{job.company}</p>
                                    <p className="timeline-desc">{job.story ?? job.description}</p>
                                    {job.groups ? (
                                        <div className="timeline-groups">
                                            {job.groups.map((group) => (
                                                <div key={group.title} className="timeline-group">
                                                    <h5>{group.title}</h5>
                                                    <ul className="timeline-bullets">
                                                        {group.bullets.map((bullet) => (
                                                            <li key={bullet}>{bullet}</li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        job.bullets &&
                                        job.bullets.length > 1 &&
                                        !job.bullets_site_hidden && (
                                            <ul className="timeline-bullets">
                                                {job.bullets.map((bullet) => (
                                                    <li key={bullet}>{bullet}</li>
                                                ))}
                                            </ul>
                                        )
                                    )}
                                </div>
                            </div>
                        ))}
                    </RevealGroup>
                    <h4 className="earlier-title">Earlier and shorter roles</h4>
                    <ul className="earlier-roles">
                        {work
                            .filter((job) => job.compact)
                            .map((job) => (
                                <li key={`${job.company}-${job.title}`}>
                                    <span className="earlier-role">{job.title}</span>
                                    <span className="earlier-org">{job.company}</span>
                                    <span className="earlier-date">{job.years}</span>
                                </li>
                            ))}
                    </ul>
                </div>

                <div className="resume-block">
                    <h3 className="block-title">
                        <Icon name="graduation-cap" />
                        Education
                    </h3>
                    <RevealGroup className="timeline">
                        {education.map((edu) => (
                            <div key={edu.school} className="timeline-item">
                                <span className="timeline-dot" />
                                <div className="timeline-content glass-card">
                                    <span className="timeline-date">{edu.graduated}</span>
                                    <h4>{edu.degree}</h4>
                                    <p className="timeline-org">{edu.school}</p>
                                    <p className="timeline-desc">{edu.description}</p>
                                </div>
                            </div>
                        ))}
                    </RevealGroup>
                </div>

                <div className="resume-block">
                    <h3 className="block-title">
                        <Icon name="badge" />
                        Skills
                    </h3>
                    <p className="block-lead">{skillmessage}</p>
                    <SkillsGrid skills={skills} />
                </div>

                <div className="resume-block">
                    <h3 className="block-title">
                        <Icon name="heart" />
                        Volunteering
                    </h3>
                    <RevealGroup className="card-grid">
                        {volunteer.map((vol) => (
                            <div key={vol.organization} className="info-card glass-card">
                                <span className="timeline-date">{vol.year}</span>
                                <h4>{vol.role}</h4>
                                <p className="timeline-org">{vol.organization}</p>
                                <p className="timeline-desc">{vol.description}</p>
                            </div>
                        ))}
                    </RevealGroup>
                </div>

                <div className="resume-block">
                    <h3 className="block-title">
                        <Icon name="badge" />
                        Certifications
                    </h3>
                    <RevealGroup className="card-grid">
                        {certifications.map((cert) => (
                            <div key={cert.name} className="info-card glass-card">
                                <span className="timeline-date">{cert.year}</span>
                                <h4>{cert.name}</h4>
                                <p className="timeline-desc">{cert.description}</p>
                            </div>
                        ))}
                    </RevealGroup>
                </div>
            </div>
        </section>
    );
};

export default Resume;
