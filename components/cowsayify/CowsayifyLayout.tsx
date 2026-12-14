import { useAtomValue } from 'jotai'
import Head from 'next/head'
import React, { useEffect } from 'react'
import { darkmodeAtom } from '../../next-core/form2/DarkmodeToggle'
import { CowListLoader } from './CowListLoader'
import { CowsayifyHeader } from './CowsayifyHeader'
import { MaintenanceBanner } from './MaintenanceBanner'
import classes from './CowsayifyLayout.module.scss'

export const siteUrl = 'https://www.cowsayify.com'
const defaultDescription =
  'Make the cow say something! Create and share classic cowsay ASCII art messages with dozens of cows, moods and thought bubbles.'

export const CowsayifyLayout = (props: {
  children: React.ReactNode
  title?: string
  description?: string
  // Path for the canonical URL, e.g. '/news'. Omit for pages that shouldn't have one.
  path?: string
  noIndex?: boolean
  // Absolute URL of a 1200x630 link-preview picture; defaults to the site icon
  image?: string
  imageAlt?: string
  // Hide the header behind the cow logo until clicked
  collapsibleHeader?: boolean
}) => {
  const title = (props.title || 'Cowsay') + ' | Cowsayify.com'
  const description = props.description || defaultDescription
  const canonical = props.path !== undefined ? siteUrl + props.path : undefined
  const image = props.image || siteUrl + '/android-chrome-512x512.png'

  const isDarkMode = useAtomValue(darkmodeAtom)

  useEffect(() => {
    if (isDarkMode) {
      document.body.classList.add('bg-slate-800')
      document.body.classList.add('dark')
    } else {
      document.body.classList.remove('bg-slate-800')
      document.body.classList.remove('dark')
    }
  }, [isDarkMode])

  return (
    <>
      <Head>
        <title>{title}</title>
        <meta charSet='utf-8' />
        <meta name='viewport' content='initial-scale=1.0, width=device-width' />
        <meta name='description' content={description} />
        {canonical && <link rel='canonical' href={canonical} />}
        {props.noIndex && <meta name='robots' content='noindex' />}
        <meta property='og:site_name' content='Cowsayify' />
        <meta property='og:type' content='website' />
        <meta property='og:title' content={title} />
        <meta property='og:description' content={description} />
        {canonical && <meta property='og:url' content={canonical} />}
        <meta property='og:image' content={image} />
        {props.image && (
          <>
            <meta property='og:image:type' content='image/png' />
            <meta property='og:image:width' content='1200' />
            <meta property='og:image:height' content='630' />
            {props.imageAlt && (
              <meta property='og:image:alt' content={props.imageAlt} />
            )}
          </>
        )}
        <meta
          name='twitter:card'
          content={props.image ? 'summary_large_image' : 'summary'}
        />
        <meta name='twitter:title' content={title} />
        <meta name='twitter:description' content={description} />
        <meta name='twitter:image' content={image} />
      </Head>
      <div className='dark:text-gray-400'>
        <CowsayifyHeader collapsible={props.collapsibleHeader} />
        <MaintenanceBanner />
        <CowListLoader />

        <div className={classes.body}>{props.children}</div>
      </div>
    </>
  )
}
