import { NextApiRequest, NextApiResponse } from 'next'
import { apiArguments } from './apiArguments-sidecar'

type ActionFunction = (
  req: NextApiRequest,
  res: NextApiResponse,
) => Promise<any>
let paths: { [k: string]: ActionFunction } = {}
export function register(path: string, action: ActionFunction) {
  // path = '/api' + path
  if (paths[path]) {
    let err = `path ${path} is already registered`
    console.error(err)
    throw new Error(err)
  }
  paths[path] = action
  console.log('register', path)
}

register('/ping', async (req, res) => {
  res.status(200)
  res.send('pong')
})

export async function gateway(req: NextApiRequest, res: NextApiResponse) {
  let path = apiArguments.getArgumentString(req, 'path')

  console.log('gateway', path)

  if (!path) {
    res.status(200)
    res.send('no-path')
    return
  }

  if (!path.startsWith('/api')) {
    res.status(200)
    res.send('no-api')
    return
  }
  path = path.substring('/api'.length)

  let pathAction = paths[path]
  if (!pathAction) {
    res.status(404)
    res.send('not-found')
    return
  }

  await pathAction(req, res)
}
