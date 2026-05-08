import { cakes } from '../../../data/cakes'
import CakeCard from '../CakeCard/CakeCard'
import styles from './CatalogGrid.module.css'

function CatalogGrid() {
  return (
    <ul className={styles.list}>
      {cakes.map((cake) => (
        <li key={cake.id} className={styles.item}>
          <CakeCard cake={cake} />
        </li>
      ))}
    </ul>
  )
}

export default CatalogGrid
