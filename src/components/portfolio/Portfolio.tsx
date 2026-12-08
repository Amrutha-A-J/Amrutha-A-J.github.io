'use client';

import { useRef, useState } from 'react';
import type { PortfolioData, PortfolioProject, ProjectImage } from '../../types/types';
import Icon from '../icons/Icon';
import './Portfolio.css';

function ProjectCarousel({ title, images }: { title: string; images: ProjectImage[] }) {
    const track = useRef<HTMLDivElement>(null);
    const [active, setActive] = useState(0);

    const moveTo = (index: number) => {
        const node = track.current;
        if (!node) return;
        const next = (index + images.length) % images.length;
        node.scrollTo({
            left: next * node.clientWidth,
            behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
        });
    };

    return (
        <div className="project-carousel" role="region" aria-roledescription="carousel" aria-label={`${title} screenshots`}>
            <div
                className="project-carousel-track"
                ref={track}
                tabIndex={images.length > 1 ? 0 : undefined}
                aria-label="Project images. Use left and right arrow keys to browse."
                onScroll={(event) => {
                    const node = event.currentTarget;
                    setActive(Math.round(node.scrollLeft / node.clientWidth));
                }}
                onKeyDown={(event) => {
                    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
                        event.preventDefault();
                        moveTo(active + (event.key === 'ArrowRight' ? 1 : -1));
                    }
                }}
            >
                {images.map((image, index) => (
                    <div className="project-slide" key={image.src} role="group" aria-roledescription="slide" aria-label={`${index + 1} of ${images.length}`}>
                        <img src={image.src} alt={image.alt} width={1200} height={800} loading={index <= active + 2 ? 'eager' : 'lazy'} decoding="async" />
                    </div>
                ))}
            </div>
            <div className="project-carousel-footer">
                <p className="project-caption" aria-live="polite">{images[active]?.alt}</p>
                {images.length > 1 && (
                    <div className="project-carousel-controls">
                        <span className="project-counter" aria-live="polite">{String(active + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}</span>
                        <button type="button" onClick={() => moveTo(active - 1)} aria-label="Previous image"><Icon name="arrow-right" className="previous-arrow" /></button>
                        <button type="button" onClick={() => moveTo(active + 1)} aria-label="Next image"><Icon name="arrow-right" /></button>
                    </div>
                )}
            </div>
        </div>
    );
}

function ProjectPreview({ title, images }: { title: string; images: ProjectImage[] }) {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const [open, setOpen] = useState(false);
    const cover = images[0];
    const extra = images.length - 1;

    const openGallery = () => {
        setOpen(true);
        dialogRef.current?.showModal();
    };

    return (
        <div className="project-preview">
            <figure className="project-cover">
                <img src={cover.src} alt={cover.alt} width={1200} height={800} loading="lazy" decoding="async" />
            </figure>
            {extra > 0 && (
                <button type="button" className="project-gallery-open" onClick={openGallery}>
                    View all {images.length} screenshots <Icon name="arrow-right" />
                </button>
            )}
            <dialog
                ref={dialogRef}
                className="project-dialog"
                aria-label={`${title} screenshots`}
                onClose={() => setOpen(false)}
                onClick={(event) => {
                    if (event.target === dialogRef.current) dialogRef.current?.close();
                }}
            >
                <div className="project-dialog-head">
                    <h3>{title}</h3>
                    <button type="button" className="project-dialog-close" onClick={() => dialogRef.current?.close()} aria-label="Close gallery">
                        <Icon name="close" />
                    </button>
                </div>
                {open && <ProjectCarousel title={title} images={images} />}
            </dialog>
        </div>
    );
}

function Project({ project, number }: { project: PortfolioProject; number: number }) {
    const image = project.image.startsWith('/') ? project.image : `/assets/img/portfolio/${project.image}`;
    const images = project.images ?? [{ src: image, alt: project.title }];

    return (
        <article className="portfolio-project">
            <div className="project-details">
                <span className="project-number">{String(number).padStart(2, '0')}</span>
                <p className="project-category">{project.category}</p>
                <h3>{project.title}</h3>
                {project.credit && <p className="project-credit">{project.credit}</p>}
                {project.description && <p className="project-description">{project.description}</p>}
                <ul className="project-technologies" aria-label="Technologies">
                    {project.technologies.split(',').map((technology) => <li key={technology}>{technology.trim()}</li>)}
                </ul>
                <div className="project-links">
                    {project.storyUrl && <a href={project.storyUrl} target="_blank" rel="noopener noreferrer">Read the story <Icon name="arrow-right" /></a>}
                    {project.url !== project.storyUrl && <a href={project.url} target="_blank" rel="noopener noreferrer">{project.linkLabel ?? 'Visit project'} <Icon name="external-link" /></a>}
                </div>
            </div>
            <ProjectPreview title={project.title} images={images} />
        </article>
    );
}

export default function Portfolio({ data }: { data: PortfolioData }) {
    return (
        <section id="portfolio" aria-labelledby="portfolio-title">
            <div className="section-container">
                <div className="section-head">
                    <span className="section-kicker">03 / Selected Work</span>
                    <h2 className="section-title" id="portfolio-title">Things I&rsquo;ve <span>built</span></h2>
                    <p className="portfolio-intro">I take on independent web projects under the <a href="https://pixelmoose.ca/" target="_blank" rel="noopener noreferrer">Pixelmoose</a> name. These are websites, applications, and tools I&rsquo;ve designed, built, and supported, including the Moose Jaw &amp; District Food Bank platform, which I started in my own time and now maintain full time.</p>
                </div>
                <div className="portfolio-projects">
                    {data.projects.map((project, index) => <Project project={project} number={index + 1} key={project.title} />)}
                </div>
            </div>
        </section>
    );
}
