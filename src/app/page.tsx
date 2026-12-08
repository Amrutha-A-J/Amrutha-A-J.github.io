import Header from '../components/header/Header';
import About from '../components/about/About';
import Resume from '../components/resume/Resume';
import Portfolio from '../components/portfolio/Portfolio';
import Blog from '../components/blog/Blog';
import Personal from '../components/personal/Personal';
import Contact from '../components/contact/Contact';
import Footer from '../components/footer/Footer';
import { resumeData, siteDescription, siteTitle, siteUrl } from '../lib/site';

export default function Home() {
    const { main, resume, portfolio, blog } = resumeData;
    const structuredData = {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'Person',
                '@id': `${siteUrl}/#person`,
                name: main.name,
                url: `${siteUrl}/`,
                image: `${siteUrl}/assets/img/${main.image}`,
                jobTitle: main.occupation,
                sameAs: main.social.map((network) => network.url),
                address: {
                    '@type': 'PostalAddress',
                    addressLocality: main.address.city,
                    addressRegion: main.address.state,
                    addressCountry: 'CA',
                },
                knowsAbout: resume.skills.map((skill) => skill.name),
            },
            {
                '@type': 'ProfilePage',
                '@id': `${siteUrl}/#profile`,
                url: `${siteUrl}/`,
                name: siteTitle,
                description: siteDescription,
                inLanguage: 'en-CA',
                mainEntity: { '@id': `${siteUrl}/#person` },
            },
        ],
    };

    return (
        <div className="App">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }}
            />
            <Header data={main} />
            <main id="main-content">
                <About data={main} />
                <Resume data={resume} />
                <Portfolio data={portfolio} />
                <Blog data={blog} />
                <Personal data={main} />
                <Contact data={main} />
            </main>
            <Footer data={main} />
        </div>
    );
}
