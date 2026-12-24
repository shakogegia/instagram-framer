'use client'
import Footer from '@/components/footer'
import Post from '@/components/post'
import Settings from '@/components/settings'
import SuggestInstall from '@/components/suggest-install'
import useSuggestInstall from '@/hooks/use-suggest-install'
import { useSideBar } from '@/providers/sidebar-provider'
import { useStore } from '@/providers/store-provider'
import classnames from 'classnames'
import { motion } from 'framer-motion'
import { useTheme } from 'next-themes'
import { useEffect } from 'react'

export default function Home() {
  const { images, selectedImage } = useStore()
  const { sideBar } = useSideBar()
  const { suggestInstall } = useSuggestInstall()
  const { theme, systemTheme } = useTheme()

  useEffect(() => {
    const isDark = theme === 'dark' || systemTheme === 'dark'
    const color = isDark ? '#000' : '#fff'
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) {
      meta.setAttribute('content', color)
    } else {
      const meta = document.createElement('meta')
      meta.setAttribute('name', 'theme-color')
      meta.setAttribute('content', color)
      document.head.appendChild(meta)
    }
  }, [systemTheme, theme])

  return (
    <>
      {suggestInstall && <SuggestInstall />}

      <motion.div
        animate={{
          scale: sideBar ? 0.8 : 1,
          opacity: sideBar ? 0.5 : 1,
        }}
        transition={{ type: 'spring', bounce: 0, duration: 0.4 }}
      >
        <main className="flex flex-col min-h-screen bg-white dark:bg-black p-4 md:p-12">
          <div className="max-w-xl mx-auto w-full border-b dark:border-neutral-700 pb-8 mb-8">
            <div className="flex flex-col gap-2 mx-auto text-center">
              <h1 className="text-3xl font-bold tracking-tight">Post Framer</h1>
              <div>
                <p className="text-sm font-semibold">
                  Add a frame to your photos and get them ready to post, without
                  cropping.
                </p>
                <p className="text-xs font-normal">
                  No images are stored on our servers.
                </p>
              </div>
            </div>
          </div>

          <div className={classnames('container flex justify-center mx-auto')}>
            <div className="flex gap-8">
              <Post />

              {images.length > 0 && (
                <div className="hidden md:block border-l dark:border-neutral-700">
                  <Settings key={selectedImage?.id} />
                </div>
              )}
            </div>
          </div>

          <Footer />
        </main>
      </motion.div>
    </>
  )
}
