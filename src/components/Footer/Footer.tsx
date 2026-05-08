import styles from './Footer.module.css'

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.main}>
          <h2 className={styles.title}>Чтобы сделать заказ, укажите ваш телефон</h2>
          <div className={styles.subtitle}>
            Мы перезвоним в течении 15 минут, чтобы уточнить ваши пожелания
          </div>
          <form action="#" className={styles.form}>
            <div className={styles.phoneRow}>
              <label className={styles.phoneLabel}>
                <input
                  type="tel"
                  className={styles.phoneInput}
                  placeholder="Номер телефона"
                  name="phone"
                  required
                />
              </label>
              <button className={styles.submitBtn} type="submit">
                Сделать заказ
              </button>
            </div>
            <label className={styles.agreement}>
              <input
                type="checkbox"
                className={styles.checkbox}
                name="agreement"
                value="yes"
                required
              />
              <span className={styles.agreementText}>
                Нажимая на кнопку, вы соглашаетесь с{' '}
                <a href="#" className={styles.agreementLink}>
                  условиями обработки персональных данных
                </a>
              </span>
            </label>
          </form>
        </div>
        <div className={styles.extra}>
          <ul className={styles.extraList}>
            <li className={styles.extraItem}>
              <a href="" className={styles.extraLink}>
                Согласие на обработку данных
              </a>
            </li>
            <li className={styles.extraItem}>
              <a href="" className={styles.extraLink}>
                Служба поддержки
              </a>
            </li>
            <li className={styles.extraItem}>
              <a href="" className={styles.extraLink}>
                Политика конфиденциальности
              </a>
            </li>
          </ul>
          <div className={styles.copyright}>
            © nazvaniesaita.ru, 2054 | Название компании или ИП ОГРН 0000000000000
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
