import { StoreProvider } from '@/providers/store-provider'
import { Inter } from 'next/font/google'
import Script from 'next/script'
import './globals.css'
import { SideBarContext, SideBarProvider } from '@/providers/sidebar-provider'
import { Sidebar } from '@/components/sidebar'
import { ThemeProvider } from '@/providers/theme-provider'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  metadataBase: new URL('https://framer.gegia.dev'),
  title: 'Post Framer',
  description:
    'Add a frame to your photos and get them ready to post, without cropping.',
  keywords: 'photo, post, frame, border, image',
  manifest: '/manifest.webmanifest',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-YF91R7D90K"
        />
        <Script id="google-analytics">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', 'G-1KJJ787RMR');
            `}
        </Script>
        <ThemeProvider>
          <SideBarProvider>
            <StoreProvider>
              {children}
              <Sidebar />
            </StoreProvider>
          </SideBarProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
