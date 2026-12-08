import { useSyncExternalStore } from 'react';

export type Theme = 'light' | 'dark';

const getSnapshot = (): Theme => document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
const getServerSnapshot = (): Theme => 'light';

const subscribe = (onChange: () => void) => {
    const observer = new MutationObserver(onChange);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    return () => observer.disconnect();
};

const useTheme = () => {
    const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

    const toggleTheme = () => {
        const nextTheme = getSnapshot() === 'dark' ? 'light' : 'dark';
        document.documentElement.dataset.theme = nextTheme;
        document.documentElement.style.colorScheme = nextTheme;
        try {
            localStorage.setItem('theme', nextTheme);
        } catch {
            /* The current theme still works when storage is unavailable. */
        }
    };

    return { theme, toggleTheme };
};

export default useTheme;
