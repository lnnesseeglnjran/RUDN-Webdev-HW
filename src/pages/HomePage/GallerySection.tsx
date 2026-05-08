import GalleryGrid from '../../components/GallerySection/GalleryGrid/GalleryGrid'
import styles from './GallerySection.module.css'

function GallerySection() {
  return (
    <section className={styles.section}>
      <h2 className={styles.title}>
        Сделали более 3.000 заказов за 2 года
      </h2>
      <p className={styles.subtitle}>
        Посмотрите фото реальных заказов из нашего instagram
      </p>
      <div className={styles.content}>
        <GalleryGrid />
      </div>
    </section>
  )
}

export default GallerySection
