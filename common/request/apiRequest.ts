import {
  createError,
  createRequesting,
  createSuccess,
  IApiRequestState,
} from './apiRequestState'
import { log } from '../log/log'

export async function get<T extends {}>(
  url: string,
  onProgress?: (r: IApiRequestState<T>) => void,
) {
  return request<T>('GET', url, undefined, onProgress)
}

export async function post<T extends {}>(
  url: string,
  data?: any,
  onProgress?: (r: IApiRequestState<T>) => void,
) {
  return request<T>('POST', url, data, onProgress)
}

// Calls one of our app/api route handlers from the browser
export async function request<T extends {}>(
  method: 'GET' | 'POST',
  url: string,
  data?: any,
  onProgress?: (r: IApiRequestState<T>) => void,
) {
  if (!url.startsWith('/api/')) {
    throw new Error(`url must start with /api/ ${url}`)
  }
  log('fetch', method, url)

  let r = createRequesting<T>()
  onProgress?.(r)

  try {
    const result = await fetch(url, {
      method,
      body: method === 'POST' ? JSON.stringify(data ?? {}) : undefined,
      headers:
        method === 'POST' ? { 'Content-Type': 'application/json' } : undefined,
    })
    const json = await result.json().catch(() => null)

    if (result.ok && json && !json.error) {
      r = createSuccess<T>(r, json)
    } else {
      r = createError<T>(r, json?.error || `http-${result.status}`)
    }
  } catch (err) {
    r = createError<T>(r, err || 'network-error')
  }
  onProgress?.(r)
  return r
}
