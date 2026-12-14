import { json, withErrors } from '../../../api-lib/http'

const randomFortune = require('random-fortune')

// A new fortune on every request
export const dynamic = 'force-dynamic'

// GET /api/fortune: a random fortune
export const GET = withErrors('fortune', async () => {
  return json({ isSuccess: true, fortune: randomFortune.fortune() })
})
