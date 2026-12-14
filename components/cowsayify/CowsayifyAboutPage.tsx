import React from 'react'
import { H1 } from '../../next-core/form2/typography/Headers'
import css from './CowsayifyAboutPage.module.scss'
import { CowsayifyLayout } from './CowsayifyLayout'
import { DisplayCow } from './DisplayCow'

const keywords = [
  'next.js',
  'react',
  'typescript',
  'serverless-api',
  'serverless-frontend',
  'full-stack-serverless',
  'vercel',
  'aws',
  'dynamodb',
  'server-side-rendering',
  'tailwindcss',
  'sass',
  'jotai',
  'state-management',
  'responsive-design',
  'dark-mode',
]

function Section(props: any) {
  return <div className={css.section}>{props.children}</div>
}

export function CowsayifyAboutPage(props: {}) {
  return (
    <CowsayifyLayout
      title='About'
      description='About Cowsayify, the classic cowsay Linux command converted for the web.'
      path='/about'
    >
      <CowsayifyAbout />
    </CowsayifyLayout>
  )
}

export const CowsayifyAbout = () => {
  return (
    <div>
      <H1>About cowsayify</H1>
      <Section>
        Originally made by Tony Monroe, cowsay is an iconic Linux command for
        sending messages
      </Section>
      <Section>
        <a href='https://en.wikipedia.org/wiki/Cowsay'>Wikipedia: Cowsay</a>
      </Section>
      <Section>Converted for the web by Steve Bushman</Section>
      <Section>
        Demonstrates these technologies:
        <br />
        {keywords.map((c) => (
          <div key={c} className={css.keyword}>
            {c}
          </div>
        ))}
      </Section>
      <Section>
        Source available on github!
        <br />
        <a href='https://github.com/bushmango/next-cowsayify'>
          https://github.com/bushmango/next-cowsayify
        </a>
      </Section>

      <Section>
        Cowsayify is an art project courtesy of <br />
        <a href='https://steviebeestudios.com'>steviebeestudios.com</a>
      </Section>

      <DisplayCow
        options={{
          text: 'Copyright 2018-2026 Steve Bushman\nMIT License\nhttps://github.com/bushmango/next-cowsayify',
          action: 'say',
        }}
      />
    </div>
  )
}
