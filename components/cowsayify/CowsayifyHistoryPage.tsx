import l from 'lodash'
import { DateTime } from 'luxon'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { useEffect } from 'react'
import { H1 } from '../../next-core/form2/typography/Headers'
import { sosCowsay } from '../state/sosCowsay-sidecar'
import css from './CowsayifyHistoryPage.module.scss'
import { CowsayifyLayout } from './CowsayifyLayout'
import { DisplayCow } from './DisplayCow'
import { FriendlyError } from './FriendlyError'
import { Loader } from './Loader'
import { ShareCow } from './ShareCow'
import { friendlyErrors } from './siteStatus'

export const CowsayifyHistoryPage = (props: {
  fromServer?: boolean
  serverStateHistory?: any
}) => {
  return (
    <CowsayifyLayout
      title='History'
      description='Messages people have made the cow say with Cowsayify.'
      path='/history'
    >
      <CowsayifyHistoryContainer {...props} />
    </CowsayifyLayout>
  )
}

export const CowsayifyHistoryContainer = (props: {
  serverStateHistory?: any
}) => {
  return (
    <div>
      <H1>Messages sent with cowsayify</H1>
      <div className={css.pageHistory}>
        <CowsayifyHistory serverStateHistory={props.serverStateHistory} />
      </div>
    </div>
  )
}

function readPage(value: unknown): number {
  const page = parseInt(typeof value === 'string' ? value : '1', 10)
  return Number.isFinite(page) && page > 0 ? page : 1
}

const pagerLinkClass =
  'rounded-md border border-gray-300 bg-white px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-gray-700'
const pagerDisabledClass =
  'rounded-md border border-gray-200 px-3 py-1.5 text-sm font-medium text-gray-400 dark:border-gray-700 dark:text-gray-500'

const HistoryPager = (props: { page: number; totalPages: number }) => {
  const { page, totalPages } = props
  if (totalPages <= 1) {
    return null
  }
  const pageHref = (p: number) => (p <= 1 ? '/history' : `/history?page=${p}`)
  return (
    <nav
      aria-label='History pages'
      className='my-4 flex items-center justify-between gap-4'
    >
      {page > 1 ? (
        <Link href={pageHref(page - 1)} className={pagerLinkClass}>
          ← Newer
        </Link>
      ) : (
        <span className={pagerDisabledClass} aria-disabled='true'>
          ← Newer
        </span>
      )}
      <span className='text-sm text-gray-600 dark:text-gray-300'>
        Page {page} of {totalPages}
      </span>
      {page < totalPages ? (
        <Link href={pageHref(page + 1)} className={pagerLinkClass}>
          Older →
        </Link>
      ) : (
        <span className={pagerDisabledClass} aria-disabled='true'>
          Older →
        </span>
      )}
    </nav>
  )
}

export const CowsayifyHistory = (props: { serverStateHistory?: any }) => {
  const router = useRouter()
  const page = readPage(router.query.page)

  useEffect(() => {
    if (router.isReady) {
      sosCowsay.fetchHistory(page)
      window.scrollTo({ top: 0 })
    }
  }, [router.isReady, page])

  const state = sosCowsay.useSubscribe()
  let { requestGetHistory } = state

  if (requestGetHistory?.error) {
    return (
      <>
        <FriendlyError
          message={friendlyErrors.history}
          onRetry={() => sosCowsay.fetchHistory(page)}
        />
        <DisplayCow
          options={
            { text: 'The herd is out to pasture. Back soon!', d: true } as any
          }
        />
      </>
    )
  }
  if (
    !requestGetHistory ||
    requestGetHistory.isFetching ||
    !requestGetHistory.response?.items
  ) {
    return <Loader />
  }
  const { totalPages, page: shownPage } = requestGetHistory.response

  let items: {
    hk: string
    createdDateTime: string
    options: any
  }[] = l.map(requestGetHistory.response.items, (c) => {
    let options: any
    try {
      options = JSON.parse(c.options)
    } catch (err) {
      options = { text: 'JSON error' }
    }
    return { hk: c.hk, createdDateTime: c.createdDateTime || '', options }
  })

  // The server already sends each page newest first
  return (
    <>
      <HistoryPager page={shownPage} totalPages={totalPages} />
      {l.map(items, (c) => (
        <div key={c.hk}>
          {/* Date on the left, share icon on the right (outside the link) */}
          <div className='flex items-center justify-between'>
            <div className={css.date}>
              {c.createdDateTime
                ? DateTime.fromISO(c.createdDateTime).toLocaleString(
                    DateTime.DATETIME_MED,
                  )
                : 'Before history'}
            </div>
            <ShareCow hk={c.hk} />
          </div>
          <Link
            href={'/cow/' + c.hk}
            aria-label={'Open this cow: ' + (c.options?.text || 'Moo')}
            className='block rounded-md transition hover:opacity-90 hover:ring-2 hover:ring-indigo-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500'
          >
            <DisplayCow options={c.options} />
          </Link>
        </div>
      ))}
      <HistoryPager page={shownPage} totalPages={totalPages} />
    </>
  )
}
