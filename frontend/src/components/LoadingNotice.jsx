import React, { useState, useEffect } from 'react'

// Spinner + message + elapsed seconds, so a slow request visibly isn't a broken page.
// With delayMs, nothing is shown unless the request is still running after that long.
const LoadingNotice = ({ title, detail, delayMs = 0 }) => {
  const [seconds, setSeconds] = useState(0)
  const [visible, setVisible] = useState(delayMs === 0)

  useEffect(() => {
    const timer = setInterval(() => setSeconds(s => s + 1), 1000)
    const show = setTimeout(() => setVisible(true), delayMs)
    return () => {
      clearInterval(timer)
      clearTimeout(show)
    }
  }, [delayMs])

  if (!visible) return null

  return (
    <div role="status" className="flex items-start gap-4 p-4 bg-neutral-900 border border-neutral-700 rounded-lg">
      <div className="w-6 h-6 mt-1 shrink-0 rounded-full border-2 border-neutral-600 border-t-white animate-spin" />
      <div className="text-left">
        <div className="font-semibold text-white">{title}</div>
        <div className="text-sm text-neutral-400">{detail}</div>
        <div className="text-xs text-neutral-500 mt-1" aria-hidden="true">{seconds}s elapsed</div>
      </div>
    </div>
  )
}

export default LoadingNotice
