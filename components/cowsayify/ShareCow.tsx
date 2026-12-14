import { Popover, PopoverButton, PopoverPanel } from '@headlessui/react'
import {
  CheckIcon,
  LinkIcon,
  PencilSquareIcon,
  QrCodeIcon,
  ShareIcon,
} from '@heroicons/react/24/outline'
import Link from 'next/link'
import { QRCodeSVG } from 'qrcode.react'
import { useState } from 'react'
import { siteUrl } from './CowsayifyLayout'

// The link people share; works on whichever host is serving the page
function cowUrl(hk: string) {
  const origin = typeof window !== 'undefined' ? window.location.origin : siteUrl
  return `${origin}/cow/${encodeURIComponent(hk)}`
}

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    // Older browsers / non-secure pages: fall back to a hidden textarea
    const ta = document.createElement('textarea')
    ta.value = text
    ta.style.position = 'fixed'
    ta.style.opacity = '0'
    document.body.appendChild(ta)
    ta.select()
    const ok = document.execCommand('copy')
    ta.remove()
    return ok
  }
}

const iconButton =
  'inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:text-gray-200 dark:hover:bg-slate-700'

const SharePanel = (props: { hk: string }) => {
  const url = cowUrl(props.hk)
  const [copied, setCopied] = useState(false)
  const [showQr, setShowQr] = useState(false)

  const onCopy = async () => {
    if (await copyText(url)) {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <div className='w-64 rounded-xl bg-white p-2 shadow-lg ring-1 ring-black/10 dark:bg-slate-800 dark:ring-white/10'>
      <div className='flex flex-wrap gap-1'>
        <button type='button' className={iconButton} onClick={onCopy}>
          {copied ? (
            <CheckIcon className='h-5 w-5 text-green-600' aria-hidden='true' />
          ) : (
            <LinkIcon className='h-5 w-5' aria-hidden='true' />
          )}
          {copied ? 'Copied!' : 'Copy link'}
        </button>
        <button
          type='button'
          className={iconButton}
          aria-expanded={showQr}
          onClick={() => setShowQr(!showQr)}
        >
          <QrCodeIcon className='h-5 w-5' aria-hidden='true' />
          QR code
        </button>
        <Link href='/' className={iconButton}>
          <PencilSquareIcon className='h-5 w-5' aria-hidden='true' />
          Make your own cow
        </Link>
      </div>
      <span className='sr-only' aria-live='polite'>
        {copied ? 'Link copied' : ''}
      </span>
      {showQr && (
        <div className='mt-2 flex flex-col items-center gap-2 p-2'>
          {/* White quiet zone so phones can read it in dark mode too */}
          <div className='rounded-lg bg-white p-3'>
            <QRCodeSVG
              value={url}
              size={176}
              marginSize={0}
              title='QR code that opens this cow'
            />
          </div>
          <p className='text-center text-xs text-gray-600 dark:text-gray-300'>
            Scan with your phone's camera to open this cow
          </p>
        </div>
      )}
    </div>
  )
}

// A faint share icon that opens copy-link and QR options
export const ShareCow = (props: {
  hk: string
  // Which way the menu opens from the icon
  align?: 'left' | 'right'
  className?: string
}) => {
  if (!props.hk) {
    return null
  }
  return (
    <Popover className={'relative ' + (props.className || '')}>
      <PopoverButton
        aria-label='Share this cow'
        title='Share this cow'
        className='rounded-full p-1.5 text-gray-400 opacity-60 transition hover:bg-white/10 hover:text-gray-200 hover:opacity-100 focus:outline-none focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-indigo-500 data-[open]:opacity-100'
      >
        <ShareIcon className='h-5 w-5' aria-hidden='true' />
      </PopoverButton>
      <PopoverPanel
        className={
          'absolute z-20 mt-2 ' +
          (props.align === 'left' ? 'left-0' : 'right-0')
        }
      >
        <SharePanel hk={props.hk} />
      </PopoverPanel>
    </Popover>
  )
}
