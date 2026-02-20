import { Inter, Inria_Serif } from 'next/font/google';

export const inria_serif = Inria_Serif({
    subsets: ['latin'],
    display: 'swap',
    weight: ['400', '700'],
    variable: '--font-inria-serif',
});

export const inter = Inter({
    weight: ['400', '700'],
    subsets: ['latin'],
    display: 'swap',
    variable: '--font-inter',
});