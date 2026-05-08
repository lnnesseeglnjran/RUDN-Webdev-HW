import Header from '../../components/Header/Header'
import HeroSection from './HeroSection'
import CatalogSection from './CatalogSection'
import GallerySection from './GallerySection'
import Footer from '../../components/Footer/Footer'
import styles from './HomePage.module.css'

function HomePage() {
  return (
    <>
      <Header />
      <main className={styles.main}>
        <HeroSection />
        <CatalogSection />
        <GallerySection />
      </main>
      <Footer />
    </>
  )
}

export default HomePage
