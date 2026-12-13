import { useEffect } from 'react'
import { sosCowsay } from '../state/sosCowsay-sidecar'
import { CowsayifyLayout } from './CowsayifyLayout'
import { DisplayCow } from './DisplayCow'
import { FriendlyError } from './FriendlyError'
import { friendlyErrors } from './siteStatus'

export const CowsaidPage = (props: { hk: string; prefetched?: any }) => {
  return (
    <CowsayifyLayout>
      <Cowsaid {...props} />
    </CowsayifyLayout>
  )
}

// Cowsaid.getInitialProps = async ({ query }) => {
//   const { key } = query
//   return await minionCowsay.fetchCow(key)
// }

export const Cowsaid = (props: { hk: string; prefetched?: any }) => {
  let { hk, prefetched } = props
  try {
    const isPrefetched = prefetched && prefetched.isSuccess

    useEffect(() => {
      if (!isPrefetched) {
        sosCowsay.fetchCow(hk)
      }
    }, [hk])

    let state = sosCowsay.useSubscribe()
    let data = state.requestGetCow.response

    if (isPrefetched) {
      data = prefetched
    }

    let options = {} as any
    let text = ''
    if (data && data.item) {
      try {
        options = JSON.parse(data.item.options || '{}')
      } catch (err) {
        options = {}
      }
    }

    text = options.text || ''

    if (!text) {
      text = 'Moooo..?'
      if (isPrefetched && !prefetched.item) {
        text = '404 cow not found!'
        options = { d: true }
      }
    }

    const isLoadError = !!state.requestGetCow.error
    if (isLoadError) {
      text = 'This cow is out to pasture. Try again soon!'
      options = { d: true }
    } else if (state.requestGetCow.isFetching) {
      text = 'Loading...'
    } else if (!options) {
      text = 'Invalid cow!!'
      options = { d: true }
    }

    options.text = text
    return (
      <>
        {isLoadError && (
          <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
            <FriendlyError
              message={friendlyErrors.cowLoad}
              onRetry={() => sosCowsay.fetchCow(hk)}
            />
          </div>
        )}
        <DisplayCow options={options} />
        {/* <div className='flex justify-center text-gray-400 mt-10'>
          Psst... share this link - {window.location.href}
        </div> */}
      </>
    )
  } catch (err) {
    console.error(err)
    return <FriendlyError message={friendlyErrors.cowLoad} />
  }
}
