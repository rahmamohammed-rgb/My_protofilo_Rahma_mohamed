import { useContent, useLang } from '../i18n.jsx'
import Heading from './Heading.jsx'

export default function Services() {
  const { t } = useLang()
  const { services } = useContent()
  return (
    <section className="sec wrap" id="services">
      <Heading title={t('servicesH')} sub={t('servicesSub')} />
      <div className="sk svc">
        {services.map((s, i) => (
          <div className="sg gc rv" key={s.title}>
            <span className="mono">{String(i + 1).padStart(2, '0')}</span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
