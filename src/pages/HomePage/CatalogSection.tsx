import CatalogGrid from '../../components/CatalogSection/CatalogGrid/CatalogGrid'
import styles from './CatalogSection.module.css'

function CatalogSection() {
  return (
    <section className={styles.catalog} id="каталог">
      <div className={styles.container}>
        <h2 className={styles.title}>
          Для любых событий и дорогих вам людей
        </h2>
        <CatalogGrid />
      </div>
    </section>
  )
}

export default CatalogSection
