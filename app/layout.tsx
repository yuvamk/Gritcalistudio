import './globals.css';
import type { Metadata } from 'next';
import { Space_Grotesk } from 'next/font/google';
import { Providers } from '@/components/providers';
import { Toaster } from 'sonner';

const spaceGrotesk = Space_Grotesk({ 
  subsets: ['latin'],
  variable: '--font-space-grotesk',
});

export const metadata: Metadata = {
  title: 'Gritcalistudio - Unleash Your Inner Strength',
  description: 'Transform your body and mind with our dynamic calisthenics programs. Experience cutting-edge fitness with video tutorials, animated guides, and personalized training.',
  keywords: 'calisthenics, fitness, gym, bodyweight training, strength training, workout videos',
  authors: [{ name: 'Gritcalistudio' }],
  viewport: 'width=device-width, initial-scale=1',
  themeColor: '#0b95da',
  openGraph: {
    title: 'Gritcalistudio - Unleash Your Inner Strength',
    description: 'Transform your body and mind with our dynamic calisthenics programs.',
    url: 'https://gritcalistudio.com',
    siteName: 'Gritcalistudio',
    images: [{
      url: '/og-image.jpg',
      width: 1200,
      height: 630,
    }],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Gritcalistudio - Unleash Your Inner Strength',
    description: 'Transform your body and mind with our dynamic calisthenics programs.',
    images: ['/og-image.jpg'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <script async src={`https://www.googletagmanager.com/gtag/js?id=${process.env.GOOGLE_ANALYTICS_ID}`}></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${process.env.GOOGLE_ANALYTICS_ID || 'G-XXXXXXXXXX'}');
            `,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              "name": "Gritcalistudio",
              "description": "Premium calisthenics and fitness studio",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "3, Westend Marg, beside Jugmug Thela, behind Kuldeep House",
                "addressLocality": "Saiyad ul Ajaib, Sainik Farm",
                "addressRegion": "New Delhi",
                "postalCode": "110030",
                "addressCountry": "IN"
              },
              "telephone": "+91-80765-14331",
              "url": "https://gritcalistudio.com",
              "openingHours": [
                "Mo-Sa 07:00-22:00"
              ],
              "image": "/og-image.jpg",
              "priceRange": "₹3999-₹15999"
            })
          }}
        />
      </head>
      <body className={`${spaceGrotesk.variable} font-sans bg-background-light dark:bg-background-dark text-gray-800 dark:text-gray-200 antialiased`}>
        <Providers>
          {children}
          <Toaster position="top-right" />
        </Providers>
      </body>
    </html>
  );
}