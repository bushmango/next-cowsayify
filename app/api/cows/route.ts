import { listHistory, saveCow } from '../../../api-lib/cows'
import { errorJson, json, shortShared, withErrors } from '../../../api-lib/http'

// Always run on request; caching is handled by Cache-Control at the CDN
export const dynamic = 'force-dynamic'

// GET /api/cows: recent shared cows, newest first
export const GET = withErrors('cows.list', async () => {
  const items = await listHistory()
  return json({ isSuccess: true, items }, { cache: shortShared })
})

// POST /api/cows { options: string }: share a cow, returns its hk
export const POST = withErrors('cows.save', async (request: Request) => {
  let body: any
  try {
    body = await request.json()
  } catch {
    return errorJson('invalid-json', 400)
  }
  const result = await saveCow(body?.options)
  if (!result.ok) {
    return errorJson(result.error, result.error === 'options-too-large' ? 413 : 400)
  }
  return json(
    { isSuccess: true, hk: result.hk },
    { status: 201, headers: { Location: `/api/cows/${result.hk}` } },
  )
})
