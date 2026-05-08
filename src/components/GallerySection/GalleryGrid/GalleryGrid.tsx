import { galleryImages } from '../../../data/cakes'
import GalleryImage from '../GalleryImage/GalleryImage'
import styles from './GalleryGrid.module.css'

function GalleryGrid() {
  return (
    <ul className={styles.grid}>
      {galleryImages.map((src, index) => (
        <GalleryImage key={src} src={src} index={index} />
      ))}
    </ul>
  )
}

export default GalleryGrid
