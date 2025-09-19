import styles from '../../css-modules/Landing/Header.module.css'

const Header = () => {
  return(
    <>
      <div className={styles.header}>
        <div className={styles.logoDiv}>
          <img src="/assets/logo.png"></img>
          <div className={styles.LogoName}>DryAF</div>
        </div>
        <div className={styles.headerFlex}>
          <div className={styles.headerLink}>Home</div>
          <div className={styles.headerLink}>Learn</div>
          <div className={styles.headerLink}>Dashboard</div>
          <div className={styles.headerLink}>Sign up</div>
        </div>
      </div>
    </>
  )
}
export default Header