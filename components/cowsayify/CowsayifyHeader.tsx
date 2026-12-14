import { Disclosure } from '@headlessui/react'
import {
  Bars3Icon as MenuIcon,
  XMarkIcon as XIcon,
} from '@heroicons/react/24/outline'
import Link from 'next/link'
import { NextRouter, useRouter } from 'next/router'
import { useState } from 'react'
import { DarkmodeToggle } from '../../next-core/form2/DarkmodeToggle'
import { cowsayifyLinks } from './cowsayifyLinks'

function isCurrentLink(href: string, router: NextRouter) {
  // Exact match or a sub-path, so /cowsaid/... doesn't light up "Cows"
  return router.pathname === href || router.pathname.startsWith(href + '/')
}

function classNames(...classes: string[]) {
  return classes.filter(Boolean).join(' ')
}

// collapsible: start as just the cow logo in the top right (used on shared
// cow pages so the cow is the focus); clicking it shows the full header
export function CowsayifyHeader(props: { collapsible?: boolean }) {
  const router = useRouter()
  const [expanded, setExpanded] = useState(false)

  if (props.collapsible && !expanded) {
    return (
      <div className='flex justify-end px-4 pt-3 sm:px-6 lg:px-8'>
        <button
          type='button'
          onClick={() => setExpanded(true)}
          aria-expanded={false}
          aria-label='Show the Cowsayify menu'
          title='Menu'
          className='rounded-lg opacity-70 transition hover:opacity-100 focus:outline-none focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-indigo-500'
        >
          <img
            className='h-12 w-auto rounded-lg'
            src='/images/cowsayify-logo.png'
            alt=''
          />
        </button>
      </div>
    )
  }

  return (
    <div className='min-h-full'>
      <Disclosure
        as='nav'
        className='bg-white dark:bg-slate-900 border-b border-gray-200 dark:border-gray-600'
      >
        {({ open }) => (
          <>
            <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
              <div className='flex justify-between h-16'>
                <div className='flex'>
                  <div className='flex-shrink-0 flex items-center'>
                    <Link href='/'>
                      <img
                        className='h-16 w-auto rounded-lg'
                        src='/images/cowsayify-logo.png'
                        alt='Cowsayify home'
                      />
                    </Link>
                  </div>
                  <div className='hidden sm:-my-px sm:ml-6 sm:flex sm:space-x-8'>
                    {cowsayifyLinks.map((item) => {
                      const isCurrent = isCurrentLink(item.href, router)
                      return (
                        <Link
                          key={item.text}
                          href={item.href}
                          className={classNames(
                            isCurrent
                              ? 'border-indigo-500 text-gray-900 dark:text-gray-300'
                              : 'border-transparent text-gray-500 dark:text-gray-400 hover:border-gray-300 hover:text-gray-700',
                            'inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium',
                          )}
                          aria-current={isCurrent ? 'page' : undefined}
                        >
                          {item.text}
                        </Link>
                      )
                    })}
                  </div>
                </div>
                <div className='hidden sm:ml-6 sm:flex sm:items-center'>
                  <DarkmodeToggle />
                </div>
                <div className='-mr-2 flex items-center gap-3 sm:hidden'>
                  <DarkmodeToggle />
                  <Disclosure.Button className='bg-white dark:bg-slate-800 inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500'>
                    <span className='sr-only'>Open main menu</span>
                    {open ? (
                      <XIcon className='block h-6 w-6' aria-hidden='true' />
                    ) : (
                      <MenuIcon className='block h-6 w-6' aria-hidden='true' />
                    )}
                  </Disclosure.Button>
                </div>
              </div>
            </div>

            <Disclosure.Panel className='sm:hidden'>
              <div className='pt-2 pb-3 space-y-1'>
                {cowsayifyLinks.map((item) => {
                  const isCurrent = isCurrentLink(item.href, router)
                  return (
                    <Disclosure.Button
                      key={item.text}
                      as={Link}
                      href={item.href}
                      className={classNames(
                        isCurrent
                          ? 'bg-indigo-50 border-indigo-500 text-indigo-700 dark:bg-slate-800 dark:text-indigo-300'
                          : 'border-transparent text-gray-600 hover:bg-gray-50 hover:border-gray-300 hover:text-gray-800 dark:text-gray-400 dark:hover:bg-slate-800',
                        'block pl-3 pr-4 py-2 border-l-4 text-base font-medium',
                      )}
                      aria-current={isCurrent ? 'page' : undefined}
                    >
                      {item.text}
                    </Disclosure.Button>
                  )
                })}
              </div>
            </Disclosure.Panel>
          </>
        )}
      </Disclosure>
    </div>
  )
}
