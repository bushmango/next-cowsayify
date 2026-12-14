// import cowsay from 'cowsay-browser'
const cowsay = require('cowsay-browser')

import { ReactNode } from 'react'
import { ICowOptions } from '../state/cowsay'

export const DisplayCow = (props: {
  options: ICowOptions
  // 'card' sizes the box to the cow itself, for grids of cows
  variant?: 'full' | 'card'
  // Shown in the box's top-right corner, e.g. a share button
  overlay?: ReactNode
}) => {
  let { options } = props

  if (!options || !options.text) {
    options = {
      text: 'Whomp',
    } as any
  }

  let cowText: string =
    options.action === 'think' ? cowsay.think(options) : cowsay.say(options)

  // Basic cow scaling
  // Get max width
  let lines = cowText.split('\n')
  let maxLen = lines.reduce(
    (prev, cur) => (cur.length > prev ? cur.length : prev),
    1,
  )
  if (props.variant === 'card') {
    return (
      <div className='flex max-w-full items-end overflow-x-auto rounded-lg bg-black px-4 py-2 text-white'>
        <pre className='text-sm leading-snug'>{cowText}</pre>
      </div>
    )
  }

  let scale = ''
  if (maxLen > 35) {
    scale = ' scale-75 sm:scale-100'
  }
  if (maxLen > 60) {
    scale = ' scale-50 sm:scale-75 md:scale-100'
  }
  if (maxLen > 95) {
    scale = ' scale-25 sm:scale-50 md:scale-75 lg:scale-100'
  }
  return (
    <div
      className={
        'relative m-4 max-w-7xl mx-auto sm:px-6 lg:px-8 bg-black text-white flex justify-center rounded-xl'
      }
    >
      <pre className={scale}>{cowText}</pre>
      {props.overlay && (
        <div className='absolute right-2 top-2'>{props.overlay}</div>
      )}
    </div>
  )
}
