import localFont from 'next/font/local';

// Self-hosted (variable, latin subset) so builds don't depend on fetching
// Google Fonts at build time.
export const bitter = localFont({
  src: '../assets/fonts/Bitter-latin.woff2',
  weight: '500 700',
  display: 'swap',
  variable: '--font-bitter',
});

export const openSans = localFont({
  src: '../assets/fonts/OpenSans-latin.woff2',
  weight: '400 700',
  display: 'swap',
  variable: '--font-open-sans',
});

export const fontVariables = `${bitter.variable} ${openSans.variable}`;
