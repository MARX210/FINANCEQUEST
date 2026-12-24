import './globals.css';

export const metadata = {
  title: 'FinanceQuest',
  description: 'FinanceQuest: uma abordagem gamificada para educação financeira no ensino médio.',
  appleWebApp: { title: 'FinanceQuest' }
};
export const viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover', themeColor: '#0a1222' };

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" data-fq="dark" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
        <script dangerouslySetInnerHTML={{ __html: "try{var t=localStorage.getItem('fq_tema');if(t)document.documentElement.dataset.fq=t}catch(e){}" }} />
      </head>
      <body>{children}<script src="/ptr.js" data-cor="#5ab4e5" data-fundo="#16243f" defer /></body>
    </html>
  );
}
