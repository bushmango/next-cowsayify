import { NextPage } from 'next'
import { useRouter } from 'next/router'
import * as React from 'react'
import { CowsaidPage } from '../../components/cowsayify/CowsaidPage'

import { GetServerSideProps } from 'next'

import { getCow, isValidHk } from '../../api-lib/cows'

export const Cowsaid_Hk_getServerSideProps: GetServerSideProps = async (
  context,
) => {
  try {
    const { hk } = context.params as any
    if (!isValidHk(hk)) {
      return { notFound: true }
    }
    const item = await getCow(hk)
    if (!item) {
      // A real 404 so search engines don't index missing cows
      return { notFound: true }
    }
    return { props: { hk, prefetched: { isSuccess: true, item } } }
  } catch (err) {
    console.error('cowsaid prefetch failed', err)
    // Temporary server trouble, not a missing cow
    context.res.statusCode = 503
    return {
      props: {
        hk: (context.params as any)?.hk || '',
        prefetched: {
          isSuccess: false,
          isError: true,
          item: null,
        },
      },
    }
  }
}

export const Cowsaid_Hk: NextPage = (props: {
  hk?: string
  prefetched?: string
  children?: React.ReactNode
}) => {
  try {
    let router = useRouter()
    const { hk } = router.query as any
    return <CowsaidPage hk={hk} prefetched={props.prefetched} />
  } catch (err) {
    return <>Page error</>
  }
}
