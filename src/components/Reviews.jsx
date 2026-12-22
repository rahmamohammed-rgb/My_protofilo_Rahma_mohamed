import { useLang, useContent } from '../i18n.jsx'
import Heading from './Heading.jsx'

export default function Reviews() {
  const { t } = useLang()
  const { reviews } = useContent()
  if (!reviews.length) return null
  return (
    <section className="sec wrap" id="reviews">
      <Heading title={t('reviewsH')} sub={t('reviewsSub')} />
      <div className="rgrid rv">
        {reviews.map((r, i) => (
          <figure className="rev gc" key={i}>
            <blockquote>{r.quote}</blockquote>
            <figcaption><b>{r.author}</b>{r.role && <small>{r.role}</small>}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
