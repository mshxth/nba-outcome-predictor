import React, { useState, useEffect } from 'react'
import { GiBasketballBall } from 'react-icons/gi'

// Bouncing ball + message, so a slow request visibly isn't a broken page.
// With delayMs, nothing is shown unless the request is still running after that long.
const LoadingNotice = ({ title, detail, delayMs = 0 }) => {
  const [visible, setVisible] = useState(delayMs === 0)

  useEffect(() => {
    const show = setTimeout(() => setVisible(true), delayMs)
    return () => clearTimeout(show)
  }, [delayMs])

  if (!visible) return null

  return (
    <div role="status" className="flex flex-col items-center text-center py-2">
      <GiBasketballBall className="text-4xl text-orange-500 animate-bounce mb-3" aria-hidden="true" />
      <div className="font-semibold text-white">{title}</div>
      <div className="text-sm text-neutral-500 mt-1">{detail}</div>
    </div>
  )
}

export default LoadingNotice
