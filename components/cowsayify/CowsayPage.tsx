import { useRouter } from 'next/router'
import React, { useEffect } from 'react'

import { CowsayifyLayout } from './CowsayifyLayout'
import { sosCowsay } from '../state/sosCowsay-sidecar'
import { CowsayOptions } from './CowsayOptions'
import { DisplayCow } from './DisplayCow'
import { useAtom } from 'jotai'
import { cowOptionsAtom } from '../state/cowsay'
import { cowListAtom } from './CowListLoader'

export const CowsayPage = (props: any) => {
  return (
    <CowsayifyLayout title='Make the cow say something' path='/'>
      <Cowsay />
    </CowsayifyLayout>
  )
}

export const Cowsay = (props: any) => {
  let [cowOptions, setCowOptions] = useAtom(cowOptionsAtom)
  let [cowList] = useAtom(cowListAtom)
  let options = sosCowsay.calcOptions(cowOptions)
  const router = useRouter()

  // Links from /cows arrive as /?cow=name: pick that cow, then tidy the URL
  useEffect(() => {
    const wanted = router.query.cow
    if (!router.isReady || typeof wanted !== 'string' || cowList.length < 1) {
      return
    }
    if (cowList.includes(wanted)) {
      setCowOptions((prev) => ({ ...prev, cow: wanted }))
    }
    router.replace(router.pathname, undefined, { shallow: true, scroll: false })
  }, [router.isReady, router.query.cow, cowList])

  return (
    <div>
      <CowsayOptions />
      <DisplayCow options={options as any} />
    </div>
  )
}
