import styles from './GalleryImage.module.css'

interface GalleryImageProps {
  src: string
  index: number
}

function GalleryImage({ src, index }: GalleryImageProps) {
  return (
    <li className={styles.item}>
      <img
        src={src}
        alt={`Пример работы ${index + 1}`}
        className={styles.image}
      />
    </li>
  )
}

export default GalleryImage
