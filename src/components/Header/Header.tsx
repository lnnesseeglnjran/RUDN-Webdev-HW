import StoreName from './StoreName/StoreName'
import Address from './Address/Address'
import Phone from './Phone/Phone'
import styles from './Header.module.css'

function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <StoreName />
        <div className={styles.headerInfo}>
          <Address />
          <Phone />
        </div>
      </div>
    </header>
  )
}

export default Header
