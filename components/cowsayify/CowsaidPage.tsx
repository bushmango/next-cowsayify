import { useEffect } from 'react'
import { sosCowsay } from '../state/sosCowsay-sidecar'
import { CowsayifyLayout, siteUrl } from './CowsayifyLayout'
import { DisplayCow } from './DisplayCow'
import { FriendlyError } from './FriendlyError'
import { ShareCow } from './ShareCow'
import { friendlyErrors } from './siteStatus'

function getCowText(prefetched: any): string {
  try {
    return JSON.parse(prefetched?.item?.options || '{}').text || ''
  } catch (err) {
    return ''
  }
}

export const CowsaidPage = (props: { hk: string; prefetched?: any }) => {
  const cowText = getCowText(props.prefetched)
  const shortText =
    cowText.length > 60 ? cowText.substring(0, 57).trim() + '...' : cowText
  return (
    <CowsayifyLayout
      title={shortText ? `The cow says: ${shortText}` : 'A cow said something'}
      description={
        cowText
          ? `The cow says: ${cowText.substring(0, 150)}`
          : 'See what the cow said on Cowsayify.'
      }
      path={props.hk ? '/cowsaid/' + encodeURIComponent(props.hk) : undefined}
      noIndex={!props.prefetched?.isSuccess}
      // A picture of this cow for link previews (Messenger, texts...)
      image={
        props.prefetched?.isSuccess && props.hk
          ? `${siteUrl}/og/cow/${encodeURIComponent(props.hk)}`
          : undefined
      }
      imageAlt={cowText ? `ASCII art cow saying: ${shortText}` : undefined}
      // Let the cow take center stage; the menu is one click away
      collapsibleHeader
    >
      <Cowsaid {...props} />
    </CowsayifyLayout>
  )
}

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
    // Only offer sharing once a real cow has loaded
    const canShare =
      !!data?.item && !isLoadError && !state.requestGetCow.isFetching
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
        <DisplayCow
          options={options}
          overlay={canShare ? <ShareCow hk={hk} /> : undefined}
        />
      </>
    )
  } catch (err) {
    console.error(err)
    return <FriendlyError message={friendlyErrors.cowLoad} />
  }
}
