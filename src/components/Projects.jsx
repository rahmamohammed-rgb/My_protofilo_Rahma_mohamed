import Slider from './Slider.jsx'
import Heading from './Heading.jsx'
import { useContent, useLang } from '../i18n.jsx'

const Arrow = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9" /></svg>
)

// One screenshot: a browser window, no carousel controls.
function Shot({ shot, title, label }) {
  return (
    <div className="cf one">
      <figure className="cf-s1">
        <div className="cf-win">
          <div className="cf-top"><i></i><i></i><i></i><span>{title}</span></div>
          <img src={shot.src} alt={`${label}: ${shot.caption}`} width={shot.w} height={shot.h} loading="lazy" draggable="false" />
        </div>
      </figure>
    </div>
  )
}

export default function Projects() {
  const { t } = useLang()
  const { projects } = useContent()
  const labels = [t('lblProblem'), t('lblTools'), t('lblResult')]
  return (
    <section className="sec wrap" id="work">
      <Heading title={t('workH')} sub={t('workSub')} />
      <div id="projects" className="plist">
        {projects.map((p) => (
          <article key={p.key} className="proj gc rv" style={{ '--pa': p.pa }}>
            <div className="ptext">
              <span className="ptype">{p.type}</span>
              <h3>{p.name}</h3>
              <div className="blocks">
                {p.blocks.map((b, i) => <p key={i}><b>{labels[i]}.</b> {b}</p>)}
              </div>
              <div className="tags">{p.tags}</div>
              <div className="plinks">
                {p.live && <a className="lnk main" href={p.live} target="_blank" rel="noopener noreferrer">{t('live')} <Arrow /></a>}
                {p.repo && <a className="lnk" href={p.repo} target="_blank" rel="noopener noreferrer">{t('code')} <Arrow /></a>}
                {p.video && <a className="lnk" href={p.video} target="_blank" rel="noopener noreferrer">{t('watch')} <Arrow /></a>}
                {p.cta && <a className="lnk main" href={p.cta.href}>{t(p.cta.key)} <Arrow /></a>}
              </div>
            </div>
            {p.shots.length > 1
              ? <Slider shots={p.shots} ratio={p.ratio} title={p.name} label={p.name} />
              : <Shot shot={p.shots[0]} title={p.name} label={p.name} />}
          </article>
        ))}
      </div>
    </section>
  )
}
