import { asset } from '../asset.js'
import { useEffect, useRef, useState } from 'react'
import { useLang, useContent } from '../i18n.jsx'
import Heading from './Heading.jsx'
import { projects } from '../data.js'

function Count({ to, prefix = '', suffix = '', dec = 0 }) {
  const ref = useRef(null)
  const [v, setV] = useState(0)
  useEffect(() => {
    if (document.documentElement.dataset.motion === 'off') { setV(to); return }
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      const t0 = performance.now()
      const tick = (now) => {
        const k = Math.min(1, (now - t0) / 1600)
        setV(+(to * (1 - Math.pow(1 - k, 3))).toFixed(dec))
        if (k < 1) requestAnimationFrame(tick)
      }
      requestAnimationFrame(tick)
    }, { threshold: 0.5 })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [to])
  return <span ref={ref}>{prefix}{dec ? v.toFixed(dec) : v}{suffix}</span>
}

export default function About() {
  const { t } = useLang()
  const { value } = useContent()
  return (
    <section className="sec wrap" id="about">
      <Heading title={t('aboutH')} sub={t('aboutSub')} />
      <div className="abt">
        <div className="rv">
          <figure className="pf">
            <img src={asset('/images/about.webp')} alt="Rahma Mohamed" width="716" height="895" loading="lazy" />
          </figure>
        </div>
        <div className="rv">
          <p className="big">{t('aboutP1')}</p>
          <div className="abt-more">
            <p>{t('aboutP2')}</p>
            <p className="hl">{t('aboutP3')}</p>
          </div>
          <h3 className="valh">{t('valueH')}</h3>
          <ul className="val">
            {value.map((v) => <li key={v.t}><b>{v.t}</b> {v.d}</li>)}
          </ul>
          <div className="path" aria-hidden="true"><span className="n"></span><span className="l"></span><span className="n"></span></div>
          <div className="plab"><span>{t('pathFrom')}</span><span>{t('pathTo')}</span></div>
        </div>
      </div>
      <div className="stats">
        <div><b><Count to={projects.length} /></b><span>{t('statProjects')}</span></div>
        <div><b><Count to={2} /></b><span>{t('statTraining')}</span></div>
        <div><b><Count to={89.8} dec={2} suffix="%" /></b><span>{t('statGrade')}</span></div>
        <div><b><Count to={3} prefix="#" /></b><span>{t('statRank')}</span></div>
      </div>
    </section>
  )
}
