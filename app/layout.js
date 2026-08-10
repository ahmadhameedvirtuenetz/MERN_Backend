import './globals.css';
import 'highlight.js/styles/github-dark.css';
import { Analytics } from '@vercel/analytics/next';

export const metadata = {
  title: 'MERN Backend Documentation',
  description: 'Comprehensive documentation for MERN Stack Backend Development - Node.js, Express.js, MongoDB',
  keywords: ['MERN', 'Node.js', 'Express.js', 'MongoDB', 'Backend', 'API', 'Documentation'],
  authors: [{ name: 'MERN Docs Team' }],
  openGraph: {
    title: 'MERN Backend Documentation',
    description: 'Learn backend development with Node.js, Express.js, and MongoDB',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className="min-h-screen bg-[#0a0a0b] text-white antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
