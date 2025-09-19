import styles from "../../css-modules/Landing/How.module.css"
const How = () => {
  return (
    <div className={styles.mainHow}>
     <div className={styles.mainHow2}>
      <div className={styles.heading}><span className={styles.span1}>Dehydration?</span> Not On Our Watch.</div>
        <div className={styles.features}>
          <div className={styles.featuresSet1}>
            <div className={styles.feature}>
              <img className={styles.pic} src="/assets/feature1.png"></img>
              <div className={styles.featureInfo}>
                <div className={styles.title}>1. Understand your daily hydration needs.</div>
                <div className={styles.info}>DryAF starts by figuring out how much water your body actually needs, based on your habits, lifestyle, and goals. No guesswork, just a personalized baseline.</div>
              </div>
            </div>

            <div className={styles.feature}>
              <div className={styles.featureInfo}>
                <div className={styles.title}>2. Get a hydration plan that fits your life.</div>
                <div className={styles.info}>Get a personalized hydration schedule that adapts to your routine, making it easier to stay on track without changing how you live.</div>
              </div>
              <img className={styles.pic} src="/assets/feature2.png"></img>
            </div>
          </div>

          <div className={styles.featuresSet2}>
            <div className={styles.feature}>
              <img className={styles.pic} src="/assets/feature3.png"></img>
              <div className={styles.featureInfo}>
                <div className={styles.title}>3. Get gentle reminders, your kidneys will thank you.</div>
                <div className={styles.info}>You’ll get thoughtful, well-timed nudges throughout the day to keep your hydration in check, subtle enough not to bug you, but helpful enough to keep you sipping.</div>
              </div>
            </div>

            <div className={styles.feature}>
              <div className={styles.featureInfo}>
                <div className={styles.title}>4. Track your progress and consistency toward daily water goals.</div>
                <div className={styles.info}>DryAF tracks your streaks and overall consistency so you can build lasting hydration habits, and actually see how you’re improving week by week.</div>
              </div>
              <img className={styles.pic} src="/assets/feature4.png"></img>
            </div>
          </div>
        </div>
     </div>
    </div>
  )
}

export default How