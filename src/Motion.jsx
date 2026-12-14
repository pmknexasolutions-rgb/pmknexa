import { useEffect, useRef } from 'react'

// Content is visible by default, including during hydration and without observers.
export function usePageMotion(route) {
  useEffect(() => {
    const preference = matchMedia('(prefers-reduced-motion: reduce)')
    if (!window.IntersectionObserver || !Element.prototype.animate) return
    const playing = new Set()
    const observer = new IntersectionObserver(entries => {
      let stagger = 0
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        observer.unobserve(entry.target)
        if (preference.matches) continue
        const anim = entry.target.animate(
          [{opacity:0, translate:'0 14px'}, {opacity:1, translate:'0 0'}],
          {duration:460, delay:Math.min(stagger++, 3)*60, easing:'cubic-bezier(.2,.75,.28,1)', fill:'backwards'}
        )
        playing.add(anim)
        anim.onfinish = () => playing.delete(anim)
      }
    }, {rootMargin:'0px 0px -3% 0px'})
    function stop() {
      observer.disconnect()
      playing.forEach(anim => anim.cancel())
      playing.clear()
    }
    if (!preference.matches) {
      document.querySelectorAll('main .cards > a, .path > div, .landing .intro, .landing .project, .networks > div, .inner .split:not(.contact) > .panel').forEach(el => observer.observe(el))
    }
    preference.addEventListener('change', stop)
    return () => {
      preference.removeEventListener('change', stop)
      stop()
    }
  }, [route])
}

const metrics = [[150,'+','Commercial projects'],[99.4,'%','SLA adherence'],[50,'+','Network partners'],[12,'+','Operating hubs']]

function Counter({value, suffix, label}) {
  const ref = useRef(null)
  useEffect(() => {
    const node = ref.current
    const media = matchMedia('(prefers-reduced-motion: reduce)')
    if (media.matches || !window.IntersectionObserver) return
    let frame
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      const start = performance.now()
      function tick(now) {
        const t = media.matches ? 1 : Math.max(0, Math.min(1,(now-start)/850))
        node.textContent = (value*(1-(1-t)**3)).toFixed(Number.isInteger(value)?0:1)+suffix
        if (t<1) frame = requestAnimationFrame(tick)
      }
      frame = requestAnimationFrame(tick)
    })
    observer.observe(node)
    return () => {observer.disconnect(); cancelAnimationFrame(frame)}
  }, [value,suffix])
  return <div><b aria-hidden="true" ref={ref}>{value}{suffix}</b><span className="sr">{value}{suffix} </span>{label}</div>
}

export function Metrics() {
  return <div className="wrap metrics">{metrics.map(([value,suffix,label])=>
    <Counter key={label} value={value} suffix={suffix} label={label}/>)}</div>
}
