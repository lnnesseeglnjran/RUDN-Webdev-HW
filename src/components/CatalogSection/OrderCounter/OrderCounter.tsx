import { useState } from 'react'
import styles from './OrderCounter.module.css'

interface OrderCounterProps {
  price: number
  onReset: () => void
}

function OrderCounter({ price, onReset }: OrderCounterProps) {
  const [count, setCount] = useState(1)

  function handleDecrement() {
    if (count === 1) {
      onReset()
    } else {
      setCount(count - 1)
    }
  }

  function handleIncrement() {
    setCount(count + 1)
  }

  return (
    <div className={styles.counter}>
      <div className={styles.controls}>
        <button className={styles.btn} onClick={handleDecrement} type="button">
          −
        </button>
        <span className={styles.count}>{count}</span>
        <button className={styles.btn} onClick={handleIncrement} type="button">
          +
        </button>
      </div>
      <div className={styles.total}>{count * price} ₽</div>
    </div>
  )
}

export default OrderCounter
