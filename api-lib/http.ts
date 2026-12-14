// Small helpers shared by the app/api route handlers

export const noStore = 'no-store'
// Shared cows never change, so the CDN can keep them for a long time
export const immutable = 'public, max-age=3600, s-maxage=31536000, immutable'
// History changes often; let Vercel's CDN absorb repeat visits
export const shortShared = 'public, max-age=0, s-maxage=30, stale-while-revalidate=300'

export function json(
  body: unknown,
  init: { status?: number; cache?: string; headers?: Record<string, string> } = {},
) {
  return Response.json(body, {
    status: init.status ?? 200,
    headers: {
      'Cache-Control': init.cache ?? noStore,
      ...init.headers,
    },
  })
}

export function errorJson(error: string, status: number) {
  return json({ isSuccess: false, error }, { status })
}

// Log the real error on the server, return a generic one to the client
export function withErrors<A extends unknown[]>(
  name: string,
  handler: (...args: A) => Promise<Response>,
) {
  return async (...args: A): Promise<Response> => {
    try {
      return await handler(...args)
    } catch (err) {
      console.error('api error', name, err)
      return errorJson('server-error', 500)
    }
  }
}
