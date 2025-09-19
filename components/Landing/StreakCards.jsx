import styles from '../../css-modules/Landing/StreakCards.module.css'

import 'bootstrap/dist/css/bootstrap.min.css';

const StreakCards = () => {

  return(
    <>
      <div className={styles.heading}>Designed to Keep You <span className={styles.consistent}>Consistent</span></div>
      <div className={styles.cards}>
        <div className={styles.card}>

          <div className={styles.sec1}>

            <img className={styles.streak} src="/assets/streakLogo.png"></img>

            <div className={styles.subsec}>
              <div className={styles.streakHead}>
                STREAK
              </div>
              <div className={styles.days}>
                <div className={styles.three}>32</div>
                <span className={styles.days1}>DAYS</span>
              </div>
            </div>
          </div>

          <div className={styles.sec2}>

            <div className={styles.streakSet}>
              <img className={styles.circle} src="/assets/tick.png"></img>
              <div className={styles.label}>Mon</div>
            </div>

            <div className={styles.streakSet}>
              <img className={styles.circle} src="/assets/tick.png"></img>
              <div className={styles.label}>Tue</div>
            </div>

            <div className={styles.streakSet}>
              <img className={styles.circle} src="/assets/tick.png"></img>
              <div className={styles.label}>Wed</div>
            </div>

            <div className={styles.streakSet}>
              <img className={styles.circle} src="/assets/tick.png"></img>
              <div className={styles.label}>Thu</div>
            </div>

            <div className={styles.streakSet}>
              <img className={styles.circle} src="/assets/tick.png"></img>
              <div className={styles.label}>Fri</div>
            </div>

            <div className={styles.streakSet}>
              <img className={styles.circle} src="/assets/tick.png"></img>
              <div className={styles.label}>Sat</div>
            </div>

            <div className={styles.streakSet}>
              <img className={styles.circle} src="/assets/tick.png"></img>
              <div className={styles.label}>Sun</div>
            </div>

          </div>

          <div className={styles.sec3}>

            <div className={styles.water}>
              WATER
            </div>

            <div className={styles.percent}>
              <div className={styles.numDone}>1.3L <span className={styles.slash}>/ 1.9L</span></div>
              <div className={styles.percentComp}>68%</div>
            </div>

            <div className={styles.bar}>
              <div className="progress" role="progressbar" aria-label="Info example" aria-valuenow={50} aria-valuemin={0} aria-valuemax={100}>
                <div className="progress-bar bg-info" style={{ width: '68%' }}></div>
              </div>
            </div>


          </div>

        </div>
        <div className={styles.hori}>

          <div className={styles.card1}>
            <img className={styles.cutie} src="/assets/vec1.png"></img>
            <div classname={styles.text}>Reminder: Your bloodstream is 90% sass and 10% dehydration. Fix that.</div>
          </div>

          <div className={styles.card1}>
            <img className={styles.cutie} src="/assets/vec2.png"></img>
            <div classname={styles.text}>Water up, buttercup.</div>
          </div>

          <div className={styles.card1}>
            <img className={styles.cutie} src="/assets/vec3.png"></img>
            <div classname={styles.text}>Hydration levels falling faster than your will to study.</div>
          </div>

          <div className={styles.card1}>
            <img className={styles.cutie} src="/assets/vec4.png"></img>
            <div classname={styles.text}>Brain running on low juice. Time to refuel!</div>
          </div>

          </div>
        </div>
    </>
  )
}

export default StreakCards;