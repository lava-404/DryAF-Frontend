import styles from "../../css-modules/Landing/Branding.module.css"

const Branding = () => {
  return(
    <>
      <div className={styles.brandingMain}>
        <div className={styles.mainFlex}>
          <div className={styles.brand}>Your personal AI assistant for tracking and improving daily hydration.</div>
          <div className={styles.tagline}>Because your kidneys deserve <span className={styles.span}>better</span></div>
          
        </div>
      </div>
    </>
  )
}
export default Branding