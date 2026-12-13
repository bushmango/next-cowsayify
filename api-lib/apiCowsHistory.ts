import { postAnonymouslyJson } from '../common/api-lib/apiUtil'
import { dynamo } from '../common/dynamo/dynamo-sidecar'
import { log } from '../common/log/log'
import { razCowsay } from './dynamoCowsay'

// Cap how much of the table one anonymous request can read
const HISTORY_LIMIT = 100

// Build dynamo data!
export function register() {
  postAnonymouslyJson('/cows/history', async (req, _res) => {
    log('cows', 'history')

    let result = await dynamo.scan(
      razCowsay,
      null,
      'hk, options, createdDateTime',
      HISTORY_LIMIT,
    )

    return { isSuccess: true, result: result }
  })
}
