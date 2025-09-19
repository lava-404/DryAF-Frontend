import Branding from '../components/Landing/Branding';
import CtaSection from '../components/Landing/CtaSection';
import Header from '../components/Landing/Header';
import How from '../components/Landing/How';
import StreakCards from '../components/Landing/StreakCards';
import styles from '../css-modules/Landing/LandingPage.module.css'
const LandingPage = () => {
  return(
    <div className={styles.superMain}>
      <Header />
      <div className={styles.main}>
        <Branding />
      </div>
      <div className={styles.main2}>
        <How />
      </div>
        <StreakCards />
        <CtaSection />
    </div>
  )
}

export default LandingPage;