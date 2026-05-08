import { useState } from 'react'
import { type Cake } from '../../../data/cakes'
import OrderCounter from '../OrderCounter/OrderCounter'
import styles from './CakeCard.module.css'

interface CakeCardProps {
  cake: Cake
}

function CakeCard({ cake }: CakeCardProps) {
  const [ordering, setOrdering] = useState(false)

  return (
    <article className={styles.card}>
      <img
        src={cake.image}
        alt={cake.name}
        className={styles.image}
        width={380}
        height={245}
      />
      <div className={styles.content}>
        <h3 className={styles.name}>{cake.name}</h3>
        <p className={styles.description}>{cake.description}</p>
        <div className={styles.price}>{cake.price} ₽/шт.</div>
        {ordering ? (
          <OrderCounter price={cake.price} onReset={() => setOrdering(false)} />
        ) : (
          <button
            className={styles.orderBtn}
            type="button"
            onClick={() => setOrdering(true)}
          >
            Заказать
          </button>
        )}
      </div>
    </article>
  )
}

export default CakeCard
