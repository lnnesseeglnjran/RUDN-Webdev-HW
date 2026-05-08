import styles from './Phone.module.css'

function Phone() {
  return (
    <div className={styles.phoneInfo}>
      <a href="tel:88128449549" className={styles.phoneLink}>
        8 (812) 844-95-49
      </a>
      <div className={styles.phoneHours}>Ежедневно с 9:00 до 20:00</div>
    </div>
  )
}

export default Phone
