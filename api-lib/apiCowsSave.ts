import { apiArguments } from '../common/api-lib/apiArguments-sidecar'
import { log } from '../common/log/log'
import { dynamo } from '../common/dynamo/dynamo-sidecar'
import { razCowsay } from './dynamoCowsay'
import { postAnonymouslyJson } from '../common/api-lib/apiUtil'
import { DateTime } from 'luxon'
import { nanoid } from 'nanoid'

// Cow text plus settings; keeps one request from storing huge items
const MAX_OPTIONS_LENGTH = 10000

// Build dynamo data!
export function register() {
  postAnonymouslyJson('/cows/save', async (req, _res) => {
    log('cows', 'save')

    const options = apiArguments.getRequiredArgumentString(req, 'options')
    if (options.length > MAX_OPTIONS_LENGTH) {
      return { isSuccess: false, error: 'options-too-large' }
    }
    try {
      let parsed = JSON.parse(options)
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
        return { isSuccess: false, error: 'invalid-options' }
      }
    } catch (err) {
      return { isSuccess: false, error: 'invalid-options' }
    }

    let hk = nanoid(10)

    let createdDateTime = DateTime.local().toISO()
    let item = {
      hk,
      options,
      createdDateTime,
    }

    let result = await dynamo.put(razCowsay, item)

    return { isSuccess: true, hk, result }
  })
}
