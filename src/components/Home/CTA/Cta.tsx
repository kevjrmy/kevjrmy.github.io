import { Icon } from '@iconify/react'
import Link from '@/i18n/LocaleLink'
import { useLocale } from '@/i18n/useLocale'
import styles from './Cta.module.css'

// The heading and subline can be replaced by the page that renders the band;
// the button is the same everywhere.
type CtaProps = {
  heading?: string
  subline?: string
}

const Cta: React.FC<CtaProps> = ({ heading, subline }) => {
  const { t } = useLocale()

  return (
    <section className={styles.section} aria-labelledby="cta-heading">
      <div className={styles.inner}>
        <div className={styles.text}>
          <h2 id="cta-heading" className={styles.heading}>{heading ?? t.cta.heading}</h2>
          <p className={styles.subline}>{subline ?? t.cta.subline}</p>
        </div>
        <Link to="/contact" className="button-primary">
          {t.cta.button}
          <Icon icon="tabler:arrow-right" width={18} height={18} aria-hidden="true" />
        </Link>
      </div>
    </section>
  )
}

export default Cta
