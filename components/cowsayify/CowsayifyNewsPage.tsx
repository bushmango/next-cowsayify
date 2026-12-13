import React from 'react'
import { H1 } from '../../next-core/form2/typography/Headers'
import { CowsayifyLayout } from './CowsayifyLayout'
import { DisplayCow } from './DisplayCow'

const news = [
  'Dec 13, 2026\nBig upgrades! Now on Next.js 16 and React 19, with security fixes and a safer cow.',
  'Aug 27, 2022\nAdded fortunes!',
  'Aug 27, 2022\nAdd favicon, simplify code, bug fixes.',
  'Aug 26, 2022\nForm layout! Also better cowstructions.',
  'Aug 24, 2022\nUpdated and moving to Tailwindcss',
  'May 19, 2020\nUpdated and moved to NextJs / Vercel!',
  'Mar 04, 2019\nAdded immer and state management support!',
  'Feb 22, 2019\nAdded different cows!',
  'Feb 22, 2019\nAdded history',
  'Feb 18, 2019\nAdded friendly urls, eyes, tongue, and the ability to think!',
  'Feb 17, 2019\nLaunched the cow',
]

export const CowsayifyNewsPage = () => {
  return (
    <CowsayifyLayout
      title='News'
      description='The latest updates to Cowsayify, told by the cow.'
      path='/news'
    >
      <CowsayifyNews />
    </CowsayifyLayout>
  )
}

export const CowsayifyNews = (props: any) => {
  return (
    <div>
      <H1>Cowsayify news!</H1>
      {news.map((newsItem, cIdx) => (
        <DisplayCow
          key={cIdx}
          options={{
            text: newsItem,
            action: 'say',
          }}
        />
      ))}
    </div>
  )
}
