import { getCow, isValidHk } from '../../../../api-lib/cows'
import { errorJson, immutable, json, withErrors } from '../../../../api-lib/http'

export const dynamic = 'force-dynamic'

// GET /api/cows/:hk: one shared cow
export const GET = withErrors(
  'cows.get',
  async (_request: Request, ctx: { params: Promise<{ hk: string }> }) => {
    const { hk } = await ctx.params
    if (!isValidHk(hk)) {
      return errorJson('not-found', 404)
    }
    const item = await getCow(hk)
    if (!item) {
      return errorJson('not-found', 404)
    }
    return json({ isSuccess: true, item }, { cache: immutable })
  },
)
