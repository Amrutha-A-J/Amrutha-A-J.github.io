import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Fraunces, IBM_Plex_Mono, Manrope } from 'next/font/google';
import { siteDescription, siteTitle, siteUrl } from '../lib/site';
import '../index.css';
import '../App.css';

const display = Fraunces({ subsets: ['latin'], display: 'swap', variable: '--font-fraunces' });
const body = Manrope({ subsets: ['latin'], display: 'swap', variable: '--font-manrope' });
const mono = IBM_Plex_Mono({ subsets: ['latin'], weight: ['400', '500'], display: 'swap', variable: '--font-ibm-plex-mono' });

export const metadata: Metadata = {
    metadataBase: new URL(siteUrl),
    title: { default: siteTitle, template: '%s | Amrutha Laxman' },
    description: siteDescription,
    authors: [{ name: 'Amrutha Laxman', url: siteUrl }, { name: 'Amy Laxman', url: siteUrl }],
    keywords: ['Amrutha Laxman', 'Amy Laxman', 'Amrutha A J', 'full-stack developer', 'Moose Jaw'],
    alternates: { canonical: '/' },
    robots: { index: true, follow: true },
    icons: { icon: '/assets/img/logo.png', apple: '/assets/img/logo.png' },
    openGraph: {
        type: 'profile',
        locale: 'en_CA',
        url: '/',
        title: siteTitle,
        description: siteDescription,
        siteName: 'Amrutha Laxman',
        firstName: 'Amrutha',
        lastName: 'Laxman',
        images: [{ url: '/social-preview.png', width: 1200, height: 630, alt: siteTitle }],
    },
    twitter: {
        card: 'summary_large_image',
        title: siteTitle,
        description: siteDescription,
        images: ['/social-preview.png'],
    },
};

const themeScript = `(function(){try{var s=localStorage.getItem('theme');var t=s==='light'||s==='dark'?s:window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark';document.documentElement.dataset.theme=t;document.documentElement.style.colorScheme=t}catch(e){document.documentElement.dataset.theme='dark'}})()`;

export default function RootLayout({ children }: { children: ReactNode }) {
    return (
        <html lang="en-CA" suppressHydrationWarning className={`${display.variable} ${body.variable} ${mono.variable}`}>
            <head>
                <script dangerouslySetInnerHTML={{ __html: themeScript }} />
                <noscript><style>{`.reveal, .reveal-stagger > * { opacity: 1 !important; transform: none !important; }`}</style></noscript>
            </head>
            <body>
                <a className="skip-link" href="#main-content">Skip to content</a>
                {children}
            </body>
        </html>
    );
}
