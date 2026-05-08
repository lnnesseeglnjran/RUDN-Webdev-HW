import styles from './HeroSection.module.css'

function HeroSection() {
  return (
    <section className={styles.hero}>
      <div className={styles.container}>
        <div className={styles.inner}>
          <div className={styles.label}>вкуснейшие</div>
          <h1 className={styles.title}>
            Пирожные и капкейки от 150 ₽/шт. с доставкой по Санкт Петербургу
          </h1>
          <p className={styles.subtitle}>
            Приготовим за 3 часа в день заказа. Доставка на авто в холодильнике.
          </p>
          <div className={styles.cta}>
            <a href="#каталог" className={styles.ctaBtn}>
              Перейти в каталог
            </a>
            <span className={styles.ctaHint}>9 различных видов на выбор</span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
