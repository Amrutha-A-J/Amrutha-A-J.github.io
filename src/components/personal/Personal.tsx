'use client';

import React from 'react';
import './Personal.css';
import { Main } from '../../types/types';
import useInView from '../../hooks/useInView';

interface PersonalProps {
    data: Main;
}

const interests = [
    {
        label: 'Rescue',
        title: 'Fostering cats',
        text: 'I foster with SCRAPS Moose Jaw and share our home with five rescue cats. Helping a nervous cat find a forever home is the best kind of project.',
    },
    {
        label: 'Player one',
        title: 'Gaming',
        text: 'I love games, and Red Dead Redemption 2 is the one I keep coming back to. The world, the story, and the details are hard to beat.',
    },
    {
        label: 'Slow hobbies',
        title: 'Gardening',
        text: 'Watching something grow from a seed is a nice change from code that either works or does not.',
    },
    {
        label: 'Sunday ritual',
        title: 'Meal prepping',
        text: 'A well planned week of food is a small system I enjoy tuning, from the grocery list to the last container.',
    },
    {
        label: 'Lately',
        title: 'Working out',
        text: 'Getting stronger is a hobby I am enjoying right now, and it is a good way to step away from the screen.',
    },
    {
        label: 'For fun',
        title: 'JavaScript & CSS experiments',
        text: 'I build small experiments just to see what the browser can do, and polishing user interfaces never gets old.',
    },
];

const Personal: React.FC<PersonalProps> = ({ data }) => {
    const { ref, inView } = useInView<HTMLDivElement>();

    if (!data) return null;

    const { address } = data;

    return (
        <section id="personal">
            <div className="section-container">
                <div ref={ref} className={`reveal${inView ? ' is-visible' : ''}`}>
                    <div className="section-head">
                        <span className="section-kicker">05 / Beyond the Code</span>
                        <h2 className="section-title">
                            A little <span>about me</span>
                        </h2>
                    </div>

                    <div className="personal-body">
                        <p>
                            I grew up in Thrissur, Kerala, and now call Moose Jaw home with my husband and our five
                            rescue cats. My cats flew three flights and crossed many countries to come to Canada
                            with me, which says a lot about how far I&rsquo;ll go for them. Away from the keyboard
                            I&rsquo;m usually working out, tending the garden, meal prepping for the week, or lost in
                            the world of Red Dead Redemption 2. Whether it&rsquo;s a foster cat, a garden, or an app,
                            I like helping things grow.
                        </p>

                        <dl className="personal-facts">
                            <div>
                                <dt>Origin</dt>
                                <dd>Thrissur, Kerala</dd>
                            </div>
                            <div>
                                <dt>Home</dt>
                                <dd>
                                    {address.city}, {address.state}
                                </dd>
                            </div>
                            <div>
                                <dt>Off duty</dt>
                                <dd>Cats, games &amp; garden</dd>
                            </div>
                        </dl>
                    </div>

                    <ul className="personal-cards">
                        {interests.map((interest) => (
                            <li key={interest.title} className="personal-card glass-card">
                                <span className="personal-card-label">{interest.label}</span>
                                <h3>{interest.title}</h3>
                                <p>{interest.text}</p>
                            </li>
                        ))}
                    </ul>

                </div>
            </div>
        </section>
    );
};

export default Personal;
