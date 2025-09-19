import styles from '../../css-modules/Landing/CtaSection.module.css'


import { useNavigate } from 'react-router-dom'
const CtaSection = () => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate('/signup')
  }

  return(
    <div className={styles.main}>
      <div className={styles.heading}>Dry Mouth, Dry Life</div>
      <div className={styles.text}>Fix that with DryAF. Join DryAF and start sipping smart, not hard.</div>
      <button className={styles.button} onClick={handleClick}>Get Started</button>
    </div>
  )
}

export default CtaSection

