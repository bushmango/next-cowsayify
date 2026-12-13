import { NextApiRequest, NextApiResponse } from 'next'
import { l } from '../lodash/lodash'
import { apiGateway } from './apiGateway-sidecar'

interface IActionResponse {
  error?: string
  isSuccess?: boolean
}

export function postAnonymouslyJson<T extends IActionResponse>(
  path: string,
  action: (req: NextApiRequest, res: NextApiResponse) => Promise<T>,
) {
  apiGateway.register(
    path,
    async (req: NextApiRequest, res: NextApiResponse) => {
      await doPost(req, res, action, { allowAnonymous: true })
    },
  )
}

async function doPost<T extends IActionResponse>(
  req: NextApiRequest,
  res: NextApiResponse,
  action: (req: NextApiRequest, res: NextApiResponse) => Promise<T>,
  options: { allowAnonymous: boolean },
) {
  if (req.method !== 'POST') {
    // Handle any other HTTP method
    res.setHeader('Allow', 'POST')
    res.status(405)
    res.send('not-allowed')
    return
  }

  if (!options.allowAnonymous) {
    // TODO: make sure we are logged in !!!
  }

  try {
    let result = await action(req, res)
    if (!result || result.error) {
      console.log('error')
      res.status(200)
      res.json(
        l.assign(
          {
            isError: true,
          },
          result || {},
        ),
      )
    } else {
      res.status(200)
      res.json(
        l.assign(
          {
            isSuccess: true,
          },
          result,
        ),
      )
    }
  } catch (err) {
    console.error('api error', req.query?.path, err)
    res.status(500)
    res.json({
      isError: true,
      error: 'server-error',
      errorType: 'uncaught-exception',
    })
  }
}
