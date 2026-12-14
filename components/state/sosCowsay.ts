import Router from 'next/router'
import { apiRequest } from '../../common/request/apiRequest-sidecar'
import { sos } from '../../common/sos/sos-sidecar'
import { ICowOptions, IFormCowsayOptions } from './cowsay'
export const cowsay = require('cowsay-browser')

export interface IApiRequestState<T> {
  isPrefetched?: boolean
  isFetching?: boolean
  isSuccess?: boolean
  response?: T
  error?: any
  startTime?: string
  endTime?: string
  requestId?: number
}

export interface IStateCowsay {
  requestSave: IApiRequestState<{ hk: string }>
  requestGetCow: IApiRequestState<{ item: { options: string } }>
  requestGetHistory: IApiRequestState<{
    items: {
      hk: string
      createdDateTime: string
      options: string
    }[]
    page: number
    pageSize: number
    total: number
    totalPages: number
  }>
}

const getSos = sos.createLazySos<IStateCowsay>('sosCowsay', 1, () => ({
  requestSave: { default: {} },
  requestGetCow: { default: {} },
  requestGetHistory: { default: {} },
}))

export const useSubscribe = sos.createUseSubscribe(getSos)

export async function doShare(formOptions: IFormCowsayOptions) {
  let options = calcOptions(formOptions)
  let result = await apiRequest.post<any>(
    '/api/cows',
    {
      options: JSON.stringify(options),
    },
    (rs) => {
      getSos().change((ds) => {
        ds.requestSave = rs
      })
    },
  )
  let hk = result.isSuccess && !result.error ? result.response?.hk : null
  if (hk) {
    Router.push('/cow/' + hk)
    return true
  }
  return false
}

// Convert our internal options into cowsay-specific options
export function calcOptions(formOptions: IFormCowsayOptions): ICowOptions {
  let { text, mode, action, cow, eyes, tongue } = formOptions

  if (text.length === 0) {
    text = 'Moo'
  }

  let options: ICowOptions = {
    text,
    action: action,
  }
  if (cow && cow !== 'default') {
    options.f = cow
  }
  if (mode === 'custom') {
    if (eyes) {
      options.e = eyes
      if (options.e.length === 1) {
        options.e += ' '
      }
    }
    if (tongue) {
      options.T = tongue
      if (options.T.length === 1) {
        options.T += ' '
      }
    }
  } else if (mode) {
    ;(options as any)[mode] = true
  }
  return options
}

export async function fetchCow(key: string) {
  return await apiRequest.get<any>(
    '/api/cows/' + encodeURIComponent(key),
    (rs) => {
      getSos().change((ds) => {
        ds.requestGetCow = rs
      })
    },
  )
}

export async function fetchHistory(page = 1) {
  return await apiRequest.get<any>('/api/cows?page=' + page, (rs) => {
    getSos().change((ds) => {
      ds.requestGetHistory = rs
    })
  })
}
