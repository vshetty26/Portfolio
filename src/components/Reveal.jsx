import { useEffect, useRef, useState } from 'react'
import { afterIntro } from '../lib/intro.js'

// Adds .is-revealed the first time the element scrolls into view.
// effect: 'settle' | 'develop' | 'rule' | undefined (children animate themselves)
export default function Reveal({ as: Tag = 'div', effect, delay, className = '', style, ...props }) {
  const ref = useRef(null)
  const [revealed, setRevealed] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setRevealed(true)
        observer.disconnect()
      },
      { rootMargin: '0px 0px -8% 0px' },
    )
    const cancel = afterIntro(() => ref.current && observer.observe(ref.current))
    return () => {
      cancel()
      observer.disconnect()
    }
  }, [])

  const classes = ['rv', effect && `rv-${effect}`, revealed && 'is-revealed', className].filter(Boolean).join(' ')
  return <Tag ref={ref} className={classes} style={delay ? { ...style, '--rv-delay': `${delay}ms` } : style} {...props} />
}
